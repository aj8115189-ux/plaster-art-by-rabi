import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
import products from "./products.js";

dotenv.config();

const seed = async () => {
  try {
    await connectDB();

    await Product.deleteMany();
    await Product.create(products);

    const adminExists = await User.findOne({ email: "admin@plasterartbyrabi.com" });
    if (!adminExists) {
      await User.create({
        name: "Rabi (Admin)",
        email: "admin@plasterartbyrabi.com",
        password: "admin12345",
        phone: "03267498636",
        role: "admin",
      });
    }

    console.log("Sample products & admin user seeded successfully.");
    process.exit();
  } catch (error) {
    console.error(`Seeding error: ${error.message}`);
    process.exit(1);
  }
};

const destroy = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    console.log("All products destroyed.");
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === "-d") {
  destroy();
} else {
  seed();
}
