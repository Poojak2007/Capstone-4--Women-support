
import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const categories = [
    "Women's Rights",
    "Government Schemes",
    "Helplines",
    "Support Organizations"
];

const emptyForm = {
    title: "",
    category: "",
    description: "",
    contactNumber: "",
    websiteLink: ""
};

function Dashboard() {
    const { token, admin } = useAuth();

    const [resources, setResources] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [pageLoading, setPageLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        loadResources();
    }, []);

    const loadResources = async () => {
        try {
            setPageLoading(true);
            setError("");

            const data = await api.getAllResources({}, token);
            setResources(data.resources || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setPageLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const resetForm = () => {
        setForm(emptyForm);
        setEditingId(null);
        setError("");
        setMessage("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");
            setMessage("");

            if (editingId) {
                const data = await api.updateResource(
                    editingId,
                    form,
                    token
                );

                setMessage(data.message || "Resource updated successfully!");
            } else {
                const data = await api.addResource(form, token);

                setMessage(data.message || "Resource added successfully!");
            }

            resetForm();
            await loadResources();
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (resource) => {
        setEditingId(resource._id);

        setForm({
            title: resource.title || "",
            category: resource.category || "",
            description: resource.description || "",
            contactNumber: resource.contactNumber || "",
            websiteLink: resource.websiteLink || ""
        });

        setMessage("");
        setError("");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this resource?"
        );

        if (!confirmDelete) return;

        try {
            setError("");
            setMessage("");

            const data = await api.deleteResource(id, token);

            setMessage(data.message || "Resource deleted successfully!");

            if (editingId === id) {
                resetForm();
            }

            await loadResources();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <main className="dashboard-page">
            <section className="dashboard-heading">
                <div>
                    <span className="section-tag">ADMIN PANEL</span>
                    <h1>Dashboard</h1>
                    <p>
                        Welcome, {admin?.name || "Admin"}.
                        Manage your portal resources here.
                    </p>
                </div>

                <div className="dashboard-count">
                    <span>Total Resources</span>
                    <strong>{resources.length}</strong>
                </div>
            </section>

            {message && (
                <div className="success-message">
                    {message}
                </div>
            )}

            {error && (
                <div className="form-error">
                    {error}
                </div>
            )}

            <section className="dashboard-form-section">
                <div className="dashboard-section-title">
                    <div>
                        <span className="section-tag">
                            RESOURCE MANAGEMENT
                        </span>
                        <h2>
                            {editingId ? "Edit Resource" : "Add New Resource"}
                        </h2>
                    </div>
                </div>

                <form className="resource-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Resource Title *</label>
                        <input
                            type="text"
                            name="title"
                            placeholder="Enter resource title"
                            value={form.title}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Category *</label>
                        <select
                            name="category"
                            value={form.category}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Category</option>
                            {categories.map((category) => (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group full-column">
                        <label>Description *</label>
                        <textarea
                            name="description"
                            placeholder="Enter resource description (minimum 20 characters)"
                            value={form.description}
                            onChange={handleChange}
                            minLength={20}
                            rows={5}
                            required
                        />
                        <small>
                            {form.description.length} characters
                        </small>
                    </div>

                    <div className="form-group">
                        <label>Contact Number</label>
                        <input
                            type="text"
                            name="contactNumber"
                            placeholder="Enter contact number"
                            value={form.contactNumber}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Website Link</label>
                        <input
                            type="url"
                            name="websiteLink"
                            placeholder="https://example.com"
                            value={form.websiteLink}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-actions full-column">
                        <button
                            type="submit"
                            className="primary-btn"
                            disabled={loading}
                        >
                            {loading
                                ? "Please wait..."
                                : editingId
                                    ? "Update Resource"
                                    : "Add Resource"}
                        </button>

                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={resetForm}
                        >
                            Clear Form
                        </button>
                    </div>
                </form>
            </section>

            <section className="dashboard-table-section">
                <div className="dashboard-section-title">
                    <div>
                        <span className="section-tag">ALL RESOURCES</span>
                        <h2>Manage Resources</h2>
                    </div>

                    <button
                        className="refresh-btn"
                        onClick={loadResources}
                    >
                        ↻ Refresh
                    </button>
                </div>

                {pageLoading ? (
                    <p className="status-message">
                        Loading resources...
                    </p>
                ) : resources.length === 0 ? (
                    <div className="empty-state">
                        <span>📚</span>
                        <h3>No Resources Available</h3>
                        <p>Add your first resource using the form above.</p>
                    </div>
                ) : (
                    <div className="table-wrapper">
                        <table className="resource-table">
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Category</th>
                                    <th>Contact</th>
                                    <th>Date Added</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {resources.map((resource) => (
                                    <tr key={resource._id}>
                                        <td className="table-title">
                                            {resource.title}
                                        </td>

                                        <td>
                                            <span className="table-category">
                                                {resource.category}
                                            </span>
                                        </td>

                                        <td>
                                            {resource.contactNumber || "—"}
                                        </td>

                                        <td>
                                            {resource.dateAdded
                                                ? new Date(
                                                    resource.dateAdded
                                                ).toLocaleDateString()
                                                : "—"}
                                        </td>

                                        <td>
                                            <div className="table-actions">
                                                <button
                                                    className="edit-btn"
                                                    onClick={() =>
                                                        handleEdit(resource)
                                                    }
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="delete-btn"
                                                    onClick={() =>
                                                        handleDelete(resource._id)
                                                    }
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </main>
    );
}

export default Dashboard;
