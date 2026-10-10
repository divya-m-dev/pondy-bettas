
require("dotenv").config();

const mongoose = require("mongoose");
const Category = require("./models/Category");

const defaultCategories = [
  "Fish",
  "Food",
  "Plant",
  "Fish Tank Plant",
  "Toy",
  "Accessories",
];

const seedCategories = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    for (const name of defaultCategories) {
      await Category.updateOne(
        { name: { $regex: `^${name}$`, $options: "i" } },
        {
          $setOnInsert: {
            name,
            description: "",
            isActive: true,
          },
        },
        { upsert: true }
      );
    }

    console.log("Default categories added successfully");
  } catch (error) {
    console.error("Category seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedCategories();