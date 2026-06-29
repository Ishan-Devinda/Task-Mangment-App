// Vercel serverless entry. Unlike server.js (which calls app.listen for local
// dev), this exports a request handler. We lazily connect to MongoDB and seed
// the admin on the first invocation, then delegate to the Express app.
require("dotenv").config();

const app = require("../src/app");
const connectDB = require("../src/config/db");
const seedAdmin = require("../src/utils/seedAdmin");

let initPromise;

const init = async () => {
  await connectDB();
  await seedAdmin();
};

module.exports = async (req, res) => {
  try {
    if (!initPromise) initPromise = init();
    await initPromise;
  } catch (err) {
    initPromise = undefined; // allow a retry on the next request
    console.error("Initialization failed:", err);
    return res
      .status(500)
      .json({ success: false, message: "Server initialization failed." });
  }
  return app(req, res);
};
