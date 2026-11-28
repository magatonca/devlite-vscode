// Express-compatible route registration for fictional fixtures.
export function registerRoutes(app) {
  app.get('/badges', (_request, response) => {
    response.json([{ title: 'Orbit', count: 2 }]);
  });
}
