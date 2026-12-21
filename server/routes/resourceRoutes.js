
const express = require("express");

const router = express.Router();

const {
    getAllResources,
    getResourceById,
    addResource,
    updateResource,
    deleteResource
} = require("../controllers/ResourceController");

const authMiddleware = require("../middleware/authMiddleware");

const {
    adminOnly
} = require("../middleware/adminMiddleware");

// PUBLIC ROUTES
router.get("/", getAllResources);

router.get("/:id", getResourceById);

// ADMIN PROTECTED ROUTES
router.post("/", authMiddleware, adminOnly, addResource);

router.put("/:id", authMiddleware, adminOnly, updateResource);

router.delete("/:id", authMiddleware, adminOnly, deleteResource);

module.exports = router;
