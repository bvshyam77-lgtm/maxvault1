/** @returns {import('vite').Plugin} */
export function appEnvPlugin() {
  return {
    name: "app-builder:app-env",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url !== "/__app-env") return next();
        const body = JSON.stringify({
          GROK_PROJECT_ID: process.env.GROK_PROJECT_ID ?? null,
          NODE_ENV: process.env.NODE_ENV ?? null,
        });
        res.statusCode = 200;
        res.setHeader("content-type", "application/json");
        res.end(body);
      });
    },
  };
}
