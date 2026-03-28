const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const Admin = require("../models/Admin");

const resetAdmin = async () => {
  try {
    // Connect to MongoDB
    const uri = process.env.MONGO_URI || "mongodb://localhost:27017/piksora";
    await mongoose.connect(uri);
    console.log("Connected to MongoDB");

    // Delete existing admin
    await Admin.deleteMany({});
    console.log("Deleted existing admins");

    // Hash password manually
    const password = "admin123";
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    console.log("\nPassword Debug:");
    console.log("Plain password:", password);
    console.log("Salt:", salt);
    console.log("Hashed password:", hashedPassword);

    // Create admin with pre-hashed password
    // We'll bypass the pre-save hook by using insertOne
    const admin = await Admin.create({
      username: "admin",
      email: "admin@piksora.com",
      password: password  // Let the pre-save hook hash it
    });

    console.log("\nAdmin created:");
    console.log("Email:", admin.email);
    console.log("Stored password hash:", admin.password);

    // Test password comparison
    const isMatch = await admin.matchPassword(password);
    console.log("\nPassword comparison test:");
    console.log("Input password:", password);
    console.log("Match result:", isMatch);

    // Also test direct bcrypt compare
    const directCompare = await bcrypt.compare(password, admin.password);
    console.log("Direct bcrypt.compare result:", directCompare);

    if (isMatch) {
      console.log("\n✅ Password hashing and comparison working correctly!");
    } else {
      console.log("\n❌ Password comparison failed!");
    }

    console.log("\nLogin credentials:");
    console.log("Email: admin@piksora.com");
    console.log("Password: admin123");

    process.exit(0);
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
};

resetAdmin();