
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

// MIDDLEWARE
app.use(cors());

app.use(express.json());

// HOME ROUTE
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Women Support and Awareness Portal API is running"
    });
});

// API ROUTES
app.use("/api/resources", require("./routes/resourceRoutes"));

app.use("/api/auth", require("./routes/authRoutes"));

// ERROR HANDLING
app.use(errorMiddleware);

// SERVER START
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.log("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
