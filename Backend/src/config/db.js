const mongoose = require("mongoose");

// Cache the connection across (warm) serverless invocations so we don't open a
// new MongoDB connection on every request. Stored on `global` to survive module
// reloads within the same lambda container.
let cached = global._mongoose;
if (!cached) {
  cached = global._mongoose = { conn: null, promise: null };
}

const connectDB = async () => {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(process.env.MONGO_URI);
  }

  cached.conn = await cached.promise;
  console.log(
    `MongoDB connected: ${cached.conn.connection.host}/${cached.conn.connection.name}`,
  );
  return cached.conn;
};

module.exports = connectDB;
