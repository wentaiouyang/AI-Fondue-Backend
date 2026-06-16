const mongoose = require('mongoose');
const env = require('./env');

let connecting = null;

/** Connect to MongoDB once per process (idempotent). */
async function connectDB() {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (connecting) return connecting;

  mongoose.set('strictQuery', true);
  connecting = mongoose
    .connect(env.mongoUrl, { dbName: env.mongoDb, serverSelectionTimeoutMS: 10000 })
    .then((m) => {
      console.log(`[db] connected to MongoDB (db: ${env.mongoDb})`);
      return m.connection;
    })
    .catch((err) => {
      connecting = null;
      throw err;
    });

  return connecting;
}

module.exports = { connectDB };
