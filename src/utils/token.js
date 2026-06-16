const jwt = require('jsonwebtoken');
const env = require('../config/env');

/** Sign a short user payload into a JWT. */
function signToken(user) {
  return jwt.sign({ sub: user._id.toString(), email: user.email }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });
}

/** Verify a JWT and return its decoded payload (throws if invalid/expired). */
function verifyToken(token) {
  return jwt.verify(token, env.jwtSecret);
}

module.exports = { signToken, verifyToken };
