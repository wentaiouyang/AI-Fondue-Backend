const { ZodError } = require('zod');
const ApiError = require('../utils/ApiError');

// 404 for unmatched routes.
function notFound(_req, res) {
  res.status(404).json({ error: 'Not found' });
}

// Central error handler — normalizes Zod, Mongo duplicate-key and ApiError.
// eslint-disable-next-line no-unused-vars
function errorHandler(err, _req, res, _next) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      error: 'Validation failed',
      details: err.issues.map((i) => ({ path: i.path.join('.'), message: i.message })),
    });
  }
  // Mongo duplicate key (e.g. email already registered, dup watchlist symbol).
  if (err && err.code === 11000) {
    return res.status(409).json({ error: 'Resource already exists', keys: err.keyValue });
  }
  if (err instanceof ApiError) {
    return res.status(err.status).json({ error: err.message, details: err.details });
  }

  console.error('[error]', err);
  return res.status(500).json({ error: 'Internal server error' });
}

module.exports = { notFound, errorHandler };
