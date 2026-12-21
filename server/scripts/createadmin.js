
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const Admin = require("../models/admin");

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const existingAdmin = await Admin.findOne({
            email: process.env.ADMIN_EMAIL.toLowerCase()
        });

        if (existingAdmin) {
            console.log("Admin already exists");
            return;
        }

        const hashedPassword = await bcrypt.hash(
            process.env.ADMIN_PASSWORD,
            10
        );

        await Admin.create({
            name: process.env.ADMIN_NAME,
            email: process.env.ADMIN_EMAIL,
            password: hashedPassword,
            role: "admin"
        });

        console.log("Admin created successfully");

    } catch (error) {
        console.log("Admin creation failed:", error.message);

    } finally {
        await mongoose.disconnect();
    }
};

if (
    !process.env.MONGO_URI ||
    !process.env.ADMIN_NAME ||
    !process.env.ADMIN_EMAIL ||
    !process.env.ADMIN_PASSWORD
) {
    console.log("Please set admin details in your .env file");
    process.exit(1);
}

createAdmin();
