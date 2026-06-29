const User = require("../models/user.model");
const { ROLES } = require("./enums");

/**
 * Ensures at least one admin account exists.
 *
 * On first run (empty DB) this creates a single seed admin from the
 * SEED_ADMIN_* env vars, flagged with `mustChangePassword: true`. The
 * frontend should detect that flag after login and force the admin to set
 * their real email + password before doing anything else.
 *
 * If an admin already exists, this does nothing (safe to run every boot).
 */
const seedAdmin = async () => {
  const adminExists = await User.exists({ role: ROLES.ADMIN });
  if (adminExists) return;

  const name = process.env.SEED_ADMIN_NAME || "Super Admin";
  const email = (
    process.env.SEED_ADMIN_EMAIL || "admin@taskapp.com"
  ).toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD || "Admin@123";

  await User.create({
    name,
    email,
    password, // hashed by the pre-save hook
    role: ROLES.ADMIN,
    mustChangePassword: true,
  });

  console.log(" Seed admin created:");
  console.log(`   email:    ${email}`);
  console.log(`   password: ${password}`);
  console.log("   Log in and change these credentials immediately.");
};

module.exports = seedAdmin;
