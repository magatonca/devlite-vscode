const slugPattern = /^[a-z]+(?:-[a-z]+)*$/u;

export function matchesFixture({ slug, tags = [] }) {
  return slugPattern.test(slug) && tags.includes('orbit');
}

console.info(matchesFixture({ slug: 'test-orbit', tags: ['orbit'] }));
