const express = require('express');
const cors = require('cors');
const env = require('./config/env');
const authRouter = require('./routes/auth');
const watchlistRouter = require('./routes/watchlist');
const { notFound, errorHandler } = require('./middleware/error');

// Builds the Express app (no DB connection / listen) so it can be imported by
// both the server entrypoint and tests.
function createApp() {
  const app = express();

  app.use(
    cors({
      origin: env.corsOrigins.includes('*') ? true : env.corsOrigins,
      credentials: true,
    })
  );
  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', service: 'ai-fondue-backend' });
  });

  app.use('/api/auth', authRouter);
  app.use('/api/watchlist', watchlistRouter);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}

module.exports = { createApp };
