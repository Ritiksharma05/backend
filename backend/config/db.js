const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
  const uri = process.env.MONGO_URI || "mongodb://localhost:27017/piksora";

  console.log("Attempting to connect to MongoDB...");

  // Try local MongoDB first
  try {
    console.log("Trying local MongoDB...");
    const conn = await mongoose.connect("mongodb://localhost:27017/piksora", {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    console.log(`Database: ${conn.connection.name}`);
    return conn;
  } catch (localError) {
    console.log("Local MongoDB not available:", localError.message);
  }

  // Try Atlas
  if (uri.includes("mongodb+srv")) {
    try {
      console.log("Trying MongoDB Atlas...");
      const conn = await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 15000,
        tlsAllowInvalidCertificates: true,
      });
      console.log(`MongoDB Atlas Connected: ${conn.connection.host}`);
      console.log(`Database: ${conn.connection.name}`);
      return conn;
    } catch (atlasError) {
      console.log("Atlas connection failed:", atlasError.message);
    }
  }

  console.log("\n⚠️  No MongoDB connection available.");
  console.log("\nTo fix this, choose ONE option:");
  console.log("\n1. START LOCAL MONGODB (Run as Administrator):");
  console.log("   net start MongoDB");
  console.log("\n2. USE MONGODB ATLAS:");
  console.log("   - Go to https://cloud.mongodb.com");
  console.log("   - Network Access → Add IP → Allow Access from Anywhere");
  console.log("   - Update MONGO_URI in .env file");
  console.log("\n3. INSTALL MONGODB LOCALLY:");
  console.log("   - Download: https://www.mongodb.com/try/download/community");
  console.log("   - Install with default settings");
  console.log("   - Restart your computer");
  console.log("   - Run: net start MongoDB");

  return null;
};

module.exports = connectDB;