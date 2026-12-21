
const Resource = require("../models/resource");

// GET ALL RESOURCES / SEARCH / FILTER
const getAllResources = async (req, res, next) => {
    try {
        const { category, search } = req.query;

        let filter = {};

        if (category) {
            filter.category = category;
        }

        if (search) {
            filter.title = {
                $regex: search,
                $options: "i"
            };
        }

        const resources = await Resource.find(filter)
            .sort({ dateAdded: -1 });

        res.status(200).json({
            success: true,
            count: resources.length,
            resources
        });

    } catch (error) {
        next(error);
    }
};

// GET SINGLE RESOURCE
const getResourceById = async (req, res, next) => {
    try {
        if (!/^[0-9a-fA-F]{24}$/.test(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Resource ID"
            });
        }

        const resource = await Resource.findById(req.params.id);

        if (!resource) {
            return res.status(404).json({
                success: false,
                message: "Resource not found"
            });
        }

        res.status(200).json({
            success: true,
            resource
        });

    } catch (error) {
        next(error);
    }
};

// ADD NEW RESOURCE
const addResource = async (req, res, next) => {
    try {
        const {
            title,
            category,
            description,
            contactNumber,
            websiteLink
        } = req.body;

        if (!title || !category || !description) {
            return res.status(400).json({
                success: false,
                message: "Title, category and description are required"
            });
        }

        const resource = await Resource.create({
            title,
            category,
            description,
            contactNumber,
            websiteLink
        });

        res.status(201).json({
            success: true,
            message: "Resource added successfully",
            resource
        });

    } catch (error) {
        next(error);
    }
};

// UPDATE RESOURCE
const updateResource = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!/^[0-9a-fA-F]{24}$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Resource ID"
            });
        }

        const allowedFields = [
            "title",
            "category",
            "description",
            "contactNumber",
            "websiteLink"
        ];

        const updateData = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            }
        });

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide fields to update"
            });
        }

        const resource = await Resource.findByIdAndUpdate(
            id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!resource) {
            return res.status(404).json({
                success: false,
                message: "Resource not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Resource updated successfully",
            resource
        });

    } catch (error) {
        next(error);
    }
};

// DELETE RESOURCE
const deleteResource = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!/^[0-9a-fA-F]{24}$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Resource ID"
            });
        }

        const resource = await Resource.findByIdAndDelete(id);

        if (!resource) {
            return res.status(404).json({
                success: false,
                message: "Resource not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Resource deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};

// EXPORT CONTROLLERS
module.exports = {
    getAllResources,
    getResourceById,
    addResource,
    updateResource,
    deleteResource
};
