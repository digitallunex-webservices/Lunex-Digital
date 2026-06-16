import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import User from "./models/User.js";

dotenv.config();

const EMAIL = (
  process.argv[2] ||
  process.env.ADMIN_EMAIL ||
  "digitallunex@gmail.com"
).toLowerCase();

const run = async () => {
  await connectDB();

  const user = await User.findOne({ email: EMAIL }).select("+password");

  if (!user) {
    console.log(`\n❌ No account found for: ${EMAIL}`);
    console.log("   → First sign up with this email at /signup (and verify),");
    console.log("     OR run `npm run seed`, then run this again.\n");
    process.exit(1);
  }

  user.role = "admin";
  user.isVerified = true;
  if (process.env.ADMIN_PASSWORD) {
    user.password = process.env.ADMIN_PASSWORD;
  }
  await user.save();

  console.log(`\n✅ SUCCESS! "${EMAIL}" is now an ADMIN.`);
  if (process.env.ADMIN_PASSWORD) {
    console.log(`   Password: ${process.env.ADMIN_PASSWORD}`);
  }
  console.log("\n👉 Log out in the browser, then log in again at /login\n");
  process.exit(0);
};

run().catch((err) => {
  console.error("❌ Error:", err.message);
  process.exit(1);
});