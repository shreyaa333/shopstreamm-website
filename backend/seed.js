// backend/seed.js
require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");
const sampleProducts = require("./products");

const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

const seedDatabase = async () => {
  if (!MONGO_URI) {
    console.error(
      "❌ No connection string found. Add MONGO_URI=<your connection string> to your .env file."
    );
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB");

    const deleted = await Product.deleteMany({});
    console.log(`🗑️  Removed ${deleted.deletedCount} existing products`);

    const inserted = await Product.insertMany(sampleProducts);
    console.log(`🌱 Seeded ${inserted.length} products`);

    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding failed:", err.message);
    process.exit(1);
  }
};

seedDatabase();