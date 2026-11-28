export interface Badge {
  readonly id: number;
  title: string;
  kind: 'ready' | 'pending';
}

const MAX_TITLE = 24;

// Keep the cards on a single line.
export function formatBadge({ title, kind }: Badge): string {
  return `${title.slice(0, MAX_TITLE)} · ${kind}`;
}
