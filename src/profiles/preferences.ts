import { visualKeys, type Scope, type Selection, type VisualKey, type VisualValue } from './catalog';

type Change = { key: VisualKey; before: VisualValue; after: VisualValue };

export interface PreferenceStore {
  read(scope: Scope, key: VisualKey): VisualValue;
  write(scope: Scope, key: VisualKey, value: VisualValue): PromiseLike<void>;
  load(scope: Scope): Change[] | undefined;
  save(scope: Scope, changes: Change[] | undefined): PromiseLike<void>;
}

export class PreferenceFailure extends Error {
  constructor(readonly incomplete: boolean) {
    super('Visual settings transaction failed');
  }
}

export class VisualPreferences {
  constructor(private readonly store: PreferenceStore) {}

  snapshot(scope: Scope, selection: Partial<Record<VisualKey, VisualValue>>): Change[] {
    return visualKeys.flatMap(key => {
      if (!Object.hasOwn(selection, key)) return [];
      const before = this.store.read(scope, key);
      const after = selection[key];
      return before === after ? [] : [{ key, before, after }];
    });
  }

  apply(scope: Scope, selection: Selection): Promise<boolean> {
    return this.commit(scope, this.snapshot(scope, selection));
  }

  prepareReset(scope: Scope): Change[] {
    return this.snapshot(scope, { colorTheme: undefined, iconTheme: undefined, productIconTheme: undefined });
  }

  reset(scope: Scope, plan: Change[]): Promise<boolean> {
    return this.commit(scope, plan);
  }

  async restore(scope: Scope): Promise<{ restored: number; skipped: number }> {
    const previous = this.store.load(scope) ?? [];
    const plan = previous.flatMap(({ key, before, after }) => this.store.read(scope, key) === after
      ? [{ key, before: after, after: before }] : []);
    await this.commit(scope, plan, true);
    return { restored: plan.length, skipped: previous.length - plan.length };
  }

  private async commit(scope: Scope, plan: Change[], restoring = false): Promise<boolean> {
    const written: Change[] = [];
    try {
      for (const change of plan) {
        if (this.store.read(scope, change.key) !== change.before) throw new PreferenceFailure(false);
        await this.store.write(scope, change.key, change.after);
        written.push(change);
      }
      if (restoring || written.length) await this.store.save(scope, restoring ? undefined : written);
      return written.length > 0;
    } catch {
      let incomplete = false;
      for (const { key, before, after } of written.reverse()) {
        try {
          if (this.store.read(scope, key) === after) await this.store.write(scope, key, before);
          else incomplete = true;
        } catch {
          incomplete = true;
        }
      }
      throw new PreferenceFailure(incomplete);
    }
  }
}
