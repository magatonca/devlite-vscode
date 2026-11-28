import { ColorThemeKind, ConfigurationTarget, ViewColumn, l10n, Uri, window, workspace, type ExtensionContext, type Webview, type WebviewPanel, type WebviewView } from 'vscode';
import { defaultProductIcons, profiles, visualKeys, type Options, type Scope } from '../profiles/catalog';
import { PreferenceFailure, VisualPreferences, type PreferenceStore } from '../profiles/preferences';
import { parseMessage } from './protocol';

export const viewId = 'devliteStudio.customization';
const historyKey = 'devliteStudio.visualHistory';

const messages = [
  'Current settings', 'Color Theme', 'File Icon Theme', 'Product Icon Theme',
  'Default VS Code icons', 'Keep current', 'None', 'Visual profiles', 'Custom combination',
  'Configuration scope', 'User', 'Workspace', 'Apply selection', 'Restore last change',
  'Reset visual overrides', 'Preview', 'Editor', 'Explorer', 'Terminal',
  'Icon gallery', 'Search technologies, names and extensions', 'Category', 'All',
  'Size', 'Background', 'Light', 'Dark', 'Extensions', 'File names', 'Languages',
  'Closed', 'Open', 'Previous page', 'Next page', 'No matching icons.',
  'Page {0} of {1}', 'DevLite icons',
  'License: MIT. Includes original DevLite artwork.', 'Version {0}',
  'Web and frontend', 'Languages and backend', 'Databases', 'Infrastructure and version control',
  'Build and testing', 'Configuration, media and documents', 'Folders',
  'Generic file', 'Generic folder', 'Project root', 'TXT / Text', 'DEB / RPM / Linux packages', 'ISO / Disk images',
  'The user scope can be overridden by workspace settings.',
  'Appearance', 'Icons', 'About', 'Open DevLite Studio', 'Active profile',
  'Pending changes', 'No pending changes',
  'Designed for Developers. Built for Productivity.',
  'Original artwork and fonts by the DevLite project.',
  'Runs offline. DevLite Studio Theme sends no telemetry.',
  'Part of the DevLite OS ecosystem.'
] as const;

export function studioHtml(webview: Webview, root: Uri, compact = false): string {
  const local = (file: string) => webview.asWebviewUri(Uri.joinPath(root, 'media', file)).toString();
  const source = webview.cspSource;
  const escape = (value: string) => value.replace(/[&"<>]/g, char => ({ '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;' })[char]!);
  return `<!doctype html><html lang="${escape(l10n.t('en'))}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src ${source}; style-src ${source}; img-src ${source}; font-src ${source}; base-uri 'none'; form-action 'none';">
<title>DevLite Customization Studio</title><link rel="stylesheet" href="${escape(local('studio.css'))}">
${compact ? '<script defer src="' + escape(local('quick.js')) + '"></script>' :
  '<script defer src="' + escape(local('gallery-data.js')) + '"></script><script defer src="' + escape(local('studio.js')) + '"></script>'}</head>
<body class="${compact ? 'quick' : 'editor-studio'}"><header><img width="28" height="28" alt="" src="${escape(local('devlite.svg'))}"><div><h1>${compact ? 'DevLite Studio' : 'DevLite Customization Studio'}</h1><p>DevLite Studio Theme <span id="version"></span></p></div></header>
<main id="studio"></main><aside id="actions" aria-label="${escape(l10n.t('Configuration scope'))}"></aside><p id="status" role="status" aria-live="polite"></p><footer id="license"></footer></body></html>`;
}

export class StudioProvider {
  private busy = false;
  private panel?: WebviewPanel;
  private readonly options: Options;
  private readonly store: PreferenceStore;
  private readonly preferences: VisualPreferences;

  constructor(private readonly context: ExtensionContext) {
    const contribution = context.extension.packageJSON.contributes;
    this.options = {
      colorTheme: contribution.themes.map(({ label }: { label: string }) => label),
      iconTheme: contribution.iconThemes,
      productIconTheme: [...contribution.productIconThemes, { id: defaultProductIcons, label: 'Default VS Code icons' }]
    };
    const storage = (scope: Scope) => scope === 'user' ? context.globalState : context.workspaceState;
    this.store = {
      read: (scope, key) => {
        const values = workspace.getConfiguration('workbench').inspect<unknown>(key);
        const current = scope === 'user' ? values?.globalValue : values?.workspaceValue;
        if (current == null || typeof current === 'string') return current;
        throw new Error('Unsupported visual setting value');
      },
      write: (scope, key, value) => workspace.getConfiguration('workbench').update(
        key, value, scope === 'user' ? ConfigurationTarget.Global : ConfigurationTarget.Workspace
      ),
      load: scope => storage(scope).get(historyKey),
      save: (scope, changes) => storage(scope).update(historyKey, changes)
    };
    this.preferences = new VisualPreferences(this.store);
  }

  open(): void {
    if (this.panel) {
      this.panel.reveal();
      return;
    }
    const panel = window.createWebviewPanel(viewId, 'DevLite Customization Studio', ViewColumn.Active, {});
    this.panel = panel;
    panel.iconPath = Uri.joinPath(this.context.extensionUri, 'media', 'devlite.svg');
    panel.onDidDispose(() => { this.panel = undefined; });
    this.attach(panel, false);
  }

  resolveWebviewView(view: WebviewView): void {
    this.attach(view, true);
  }

  private attach(view: WebviewPanel | WebviewView, compact: boolean): void {
    const { webview } = view;
    const root = this.context.extensionUri;
    const icons = Uri.joinPath(root, 'icons', 'generated');
    webview.options = { enableScripts: true, localResourceRoots: compact ? [Uri.joinPath(root, 'media')] : [Uri.joinPath(root, 'media'), icons, Uri.joinPath(root, 'product-icons')] };

    const hasWorkspace = () => Boolean(workspace.workspaceFile || workspace.workspaceFolders?.length);
    const state = () => {
      const configuration = workspace.getConfiguration('workbench');
      const active = Object.fromEntries(visualKeys.map(key => [key, configuration.get(key)]));
      const windowSettings = workspace.getConfiguration('window');
      const preferred = {
        [ColorThemeKind.Light]: 'preferredLightColorTheme',
        [ColorThemeKind.Dark]: 'preferredDarkColorTheme',
        [ColorThemeKind.HighContrast]: 'preferredHighContrastColorTheme',
        [ColorThemeKind.HighContrastLight]: 'preferredHighContrastLightColorTheme'
      };
      const kind = window.activeColorTheme.kind;
      const highContrast = kind === ColorThemeKind.HighContrast || kind === ColorThemeKind.HighContrastLight;
      if (windowSettings.get('autoDetectColorScheme') || (highContrast && windowSettings.get('autoDetectHighContrast'))) {
        active.colorTheme = configuration.get(preferred[kind], active.colorTheme);
      }
      const effective = Object.fromEntries(Object.entries(active).filter(([, value]) => value === null || typeof value === 'string'));
      return {
        active: effective,
        appearance: kind === ColorThemeKind.Light || kind === ColorThemeKind.HighContrastLight ? 'light' : 'dark',
        hasWorkspace: hasWorkspace(),
        restores: { user: Boolean(this.store.load('user')?.length), workspace: Boolean(this.store.load('workspace')?.length) }
      };
    };
    const sendState = () => webview.postMessage({ type: 'state', ...state() });

    const subscriptions = [
      workspace.onDidChangeConfiguration(event => {
        if (event.affectsConfiguration('workbench') || event.affectsConfiguration('window')) void sendState();
      }),
      window.onDidChangeActiveColorTheme(() => { void sendState(); }),
      workspace.onDidChangeWorkspaceFolders(() => { void sendState(); }),
      webview.onDidReceiveMessage(async (raw: unknown) => {
        if (compact && raw && typeof raw === 'object' && Object.keys(raw).length === 1 &&
          (raw as { type?: unknown }).type === 'openStudio') {
          this.open();
          return;
        }
        const message = parseMessage(raw, this.options);
        if (!message) return;
        if (message.type === 'ready') {
          await webview.postMessage({
            type: 'init', ...state(), options: this.options,
            version: this.context.extension.packageJSON.version,
            iconBase: webview.asWebviewUri(icons).toString(),
            strings: Object.fromEntries(messages.map(key => [key, l10n.t(key)])),
            profiles: profiles.map(({ name, description, ...profile }) => ({ ...profile, name: l10n.t(name), description: l10n.t(description) }))
          });
          return;
        }
        if (compact) return;
        if (this.busy || (message.scope === 'workspace' && !hasWorkspace())) {
          await webview.postMessage({ type: 'result', text: l10n.t('The selected scope is unavailable or another change is in progress.') });
          return;
        }
        this.busy = true;
        let text = '';
        let applied = false;
        try {
          if (message.type === 'apply') {
            text = await this.preferences.apply(message.scope, message.selection)
              ? l10n.t('Visual settings applied.') : l10n.t('No settings changed.');
            applied = true;
          } else if (message.type === 'restore') {
            const { restored, skipped } = await this.preferences.restore(message.scope);
            text = skipped ? l10n.t('Restored {0}. Preserved {1} externally changed settings.', restored, skipped)
              : restored ? l10n.t('Previous settings restored.') : l10n.t('No settings to restore.');
          } else {
            const plan = this.preferences.prepareReset(message.scope);
            const label = l10n.t('Reset overrides');
            const scopeLabel = message.scope === 'workspace' ? l10n.t('Workspace') : l10n.t('User');
            const answer = plan.length && await window.showWarningMessage(
              l10n.t('Remove the three visual overrides from {0}? Values from other scopes and VS Code defaults will be inherited.', scopeLabel),
              { modal: true }, label
            );
            text = !plan.length ? l10n.t('No settings changed.') : answer === label
              ? await this.preferences.reset(message.scope, plan) ? l10n.t('Visual overrides reset.') : l10n.t('No settings changed.')
              : l10n.t('Reset canceled.');
          }
        } catch (error) {
          text = error instanceof PreferenceFailure && error.incomplete
            ? l10n.t('Some changes could not be rolled back. Review the current visual settings.')
            : l10n.t('Visual settings could not be changed. Review your scope and try again.');
        } finally {
          this.busy = false;
          await webview.postMessage({ type: 'result', text, applied, ...state() });
        }
      })
    ];
    view.onDidDispose(() => subscriptions.forEach(subscription => subscription.dispose()));
    webview.html = studioHtml(webview, root, compact);
  }
}
