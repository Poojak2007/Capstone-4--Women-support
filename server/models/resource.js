
const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },

    category: {
        type: String,
        required: true,
        enum: [
            "Women's Rights",
            "Government Schemes",
            "Helplines",
            "Support Organizations"
        ]
    },

    description: {
        type: String,
        required: true,
        minlength: 20,
        trim: true
    },

    contactNumber: {
        type: String,
        default: ""
    },

    websiteLink: {
        type: String,
        default: "",
        validate: {
            validator: function(value) {
                return !value || /^https?:\/\/.+/.test(value);
            },
            message: "Enter a valid website URL"
        }
    },

    dateAdded: {
        type: Date,
        default: Date.now
    },

    status: {
        type: String,
        enum: ["Active", "Inactive", "Pending"],
        default: "Active"
    }

}, {
    timestamps: true
});

const Resource = mongoose.model("Resource", resourceSchema);

module.exports = Resource;
