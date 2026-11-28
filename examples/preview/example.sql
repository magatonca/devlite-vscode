-- Fictional rows for a read-only query.
WITH badges (id, title, points) AS (
    VALUES (1, 'Orbit', 8), (2, 'Comet', 13)
)
SELECT title, SUM(points) AS total
FROM badges
WHERE points >= 8
GROUP BY title
ORDER BY total DESC;
