
import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../services/api";

const categories = [
    "Women's Rights",
    "Government Schemes",
    "Helplines",
    "Support Organizations"
];

function Resources() {
    const [resources, setResources] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [searchParams] = useSearchParams();

    useEffect(() => {
        setCategory(searchParams.get("category") || "");
    }, [searchParams]);

    useEffect(() => {
        const timer = setTimeout(() => {
            loadResources();
        }, 300);

        return () => clearTimeout(timer);
    }, [search, category]);

    const loadResources = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await api.getAllResources({
                search,
                category
            });

            setResources(data.resources || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="page-container">
            <section className="page-heading">
                <span className="section-tag">INFORMATION DIRECTORY</span>
                <h1>Explore Resources</h1>
                <p>
                    Discover useful information and support services.
                </p>
            </section>

            <section className="filter-section">
                <input
                    type="text"
                    placeholder="Search resources..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="">All Categories</option>
                    {categories.map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>
            </section>

            {loading ? (
                <p className="status-message">Loading resources...</p>
            ) : error ? (
                <p className="error-message">{error}</p>
            ) : resources.length === 0 ? (
                <div className="empty-state">
                    <span>🔎</span>
                    <h3>No resources found</h3>
                    <p>Try another search or category.</p>
                </div>
            ) : (
                <div className="resource-grid">
                    {resources.map((resource) => (
                        <article className="resource-card" key={resource._id}>
                            <span className="resource-category">
                                {resource.category}
                            </span>

                            <h3>{resource.title}</h3>

                            <p>
                                {resource.description?.length > 140
                                    ? `${resource.description.slice(0, 140)}...`
                                    : resource.description}
                            </p>

                            {resource.contactNumber && (
                                <p className="resource-contact">
                                    📞 {resource.contactNumber}
                                </p>
                            )}

                            <Link
                                to={`/resources/${resource._id}`}
                                className="read-more"
                            >
                                View Details →
                            </Link>
                        </article>
                    ))}
                </div>
            )}
        </main>
    );
}

export default Resources;
