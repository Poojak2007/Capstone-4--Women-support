
const express = require("express");

const router = express.Router();

const {
    loginUser
} = require("../controllers/authController");

// ADMIN LOGIN
router.post("/login", loginUser);

module.exports = router;
