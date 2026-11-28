import { formatBadge, type Badge } from './example';

export function BadgeCard({ badge }: { badge: Badge }) {
  return (
    <article className="badge" aria-label={badge.title}>
      <strong>{formatBadge(badge)}</strong>
      <span>{badge.id + 1}</span>
    </article>
  );
}
