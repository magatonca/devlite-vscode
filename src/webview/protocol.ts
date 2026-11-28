import { isAllowed, visualKeys, type Options, type Scope, type Selection } from '../profiles/catalog';

type Message =
  | { type: 'ready' }
  | { type: 'apply'; scope: Scope; selection: Selection }
  | { type: 'restore' | 'reset'; scope: Scope };

function record(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function parseMessage(value: unknown, options: Options): Message | undefined {
  if (!record(value)) return;
  if (value.type === 'ready' && Object.keys(value).length === 1) return { type: 'ready' };
  if (value.scope !== 'user' && value.scope !== 'workspace') return;
  const scope = value.scope;
  if ((value.type === 'restore' || value.type === 'reset') && Object.keys(value).length === 2) {
    return { type: value.type, scope };
  }
  if (value.type !== 'apply' || Object.keys(value).length !== 3 || !record(value.selection)) return;

  const selection: Selection = {};
  const keys = Object.keys(value.selection);
  if (!keys.length || keys.some((key) => !visualKeys.some((allowed) => allowed === key))) return;
  for (const key of visualKeys) {
    if (!Object.hasOwn(value.selection, key)) continue;
    const id = value.selection[key];
    if (typeof id !== 'string' || !isAllowed(options, key, id)) return;
    selection[key] = id;
  }
  return { type: 'apply', scope, selection };
}
