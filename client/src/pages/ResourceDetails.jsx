
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";

function ResourceDetails() {
    const { id } = useParams();

    const [resource, setResource] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadResource = async () => {
            try {
                const data = await api.getResourceById(id);
                setResource(data.resource || null);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadResource();
    }, [id]);

    if (loading) {
        return <p className="status-message">Loading details...</p>;
    }

    if (error || !resource) {
        return (
            <main className="page-container">
                <p className="error-message">
                    {error || "Resource not found"}
                </p>
                <Link to="/resources" className="primary-btn">
                    Back to Resources
                </Link>
            </main>
        );
    }

    return (
        <main className="page-container">
            <Link to="/resources" className="back-link">
                ← Back to Resources
            </Link>

            <article className="details-card">
                <span className="resource-category">
                    {resource.category}
                </span>

                <h1>{resource.title}</h1>

                <div className="details-divider"></div>

                <h3>About this Resource</h3>
                <p className="details-description">
                    {resource.description}
                </p>

                {resource.contactNumber && (
                    <div className="detail-item">
                        <strong>Contact Number</strong>
                        <p>{resource.contactNumber}</p>
                    </div>
                )}

                {resource.websiteLink && (
                    <div className="detail-item">
                        <strong>Official Website</strong>
                        <p>
                            <a
                                href={resource.websiteLink}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Visit Website →
                            </a>
                        </p>
                    </div>
                )}

                {resource.dateAdded && (
                    <div className="detail-item">
                        <strong>Date Added</strong>
                        <p>
                            {new Date(resource.dateAdded).toLocaleDateString()}
                        </p>
                    </div>
                )}
            </article>
        </main>
    );
}

export default ResourceDetails;
