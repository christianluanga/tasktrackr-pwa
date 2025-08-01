import mongoose from "mongoose";
import dotenv from "dotenv";
import Task from "../src/models/Task";

// Load env
dotenv.config();

// Example seed data
const seedTasks = [
  { title: "Write presentation slides", completed: false },
  { title: "Fix offline caching bug", completed: false },
  { title: "Push backend to GitHub", completed: true },
  { title: "Test PWA install flow", completed: false },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI as string);
    console.log("✅ Connected to MongoDB");

    // Clear collection (optional)
    await Task.deleteMany({});
    console.log("🧹 Cleared Task collection");

    // Insert new tasks
    const inserted = await Task.insertMany(seedTasks);
    console.log(`🌱 Inserted ${inserted.length} tasks`);

    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  }
}

seed();
