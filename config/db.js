const mongoose = require("mongoose");

async function db() {
  try {
    // await mongoose.connect("mongodb://localhost:27017/Assignment-13");
    await mongoose.connect(
      "mongodb+srv://DevarajM:DevatEntri2025@assignment-12-databaset.ouxlphr.mongodb.net/?retryWrites=true&w=majority&appName=Assignment-12-DatabaseTask",
      {
        ssl: true,
        tlsAllowInvalidCertificates: false,
      }
    );

    console.log("✅ Database connection established");
  } catch {
    console.log("❌ Failed to connect to Database");
  }
}

module.exports = db;