const { createApp } = require('./app');
const { connectDB } = require('./config/db');
const env = require('./config/env');

async function start() {
  try {
    await connectDB();
  } catch (err) {
    console.error('[startup] failed to connect to MongoDB:', err.message);
    process.exit(1);
  }

  const app = createApp();
  const server = app.listen(env.port, () => {
    console.log(`[server] AI Fondue backend listening on http://localhost:${env.port}`);
  });

  server.on('error', (err) => {
    console.error('[server] failed to start:', err);
    process.exit(1);
  });

  process.on('SIGINT', () => server.close(() => process.exit(0)));
  process.on('SIGTERM', () => server.close(() => process.exit(0)));
}

start();
