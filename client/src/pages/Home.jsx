
import React from "react";
import { Link } from "react-router-dom";

const categories = [
    {
        title: "Women's Rights",
        icon: "⚖️",
        description: "Learn about women's legal rights and protections."
    },
    {
        title: "Government Schemes",
        icon: "🏛️",
        description: "Discover government schemes and benefits."
    },
    {
        title: "Helplines",
        icon: "📞",
        description: "Find important emergency and support numbers."
    },
    {
        title: "Support Organizations",
        icon: "🤝",
        description: "Connect with organizations providing support."
    }
];

function Home() {
    return (
        <div className="home-page">
            <section className="hero">
                <div className="hero-content">
                    <span className="hero-label">
                        INFORMATION • AWARENESS • SUPPORT
                    </span>

                    <h1>
                        Empowering Women.
                        <br />
                        <span>Creating a Better Future.</span>
                    </h1>

                    <p>
                        Explore women's rights, government schemes,
                        helplines and support organizations in one place.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/resources" className="primary-btn">
                            Explore Resources →
                        </Link>

                        <a href="#categories" className="secondary-btn">
                            Learn More
                        </a>
                    </div>
                </div>

                <div className="hero-art">
                    <div className="hero-circle">
                        <span>♀</span>
                    </div>
                    <div className="floating-card card-one">
                        <span>💗</span> Awareness
                    </div>
                    <div className="floating-card card-two">
                        <span>✨</span> Empowerment
                    </div>
                </div>
            </section>

            <section className="intro-section">
                <span className="section-tag">ABOUT OUR PORTAL</span>
                <h2>Knowledge is the first step towards empowerment.</h2>
                <p>
                    Our portal provides useful information about women's
                    rights, welfare schemes, emergency helplines and
                    organizations that offer support.
                </p>
            </section>

            <section className="categories-section" id="categories">
                <div className="section-heading">
                    <span className="section-tag">EXPLORE INFORMATION</span>
                    <h2>Explore Our Categories</h2>
                    <p>Find the information and support you need.</p>
                </div>

                <div className="category-grid">
                    {categories.map((category) => (
                        <Link
                            to={`/resources?category=${encodeURIComponent(category.title)}`}
                            className="category-card"
                            key={category.title}
                        >
                            <div className="category-icon">
                                {category.icon}
                            </div>

                            <h3>{category.title}</h3>
                            <p>{category.description}</p>

                            <span className="card-link">
                                Explore Resources →
                            </span>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="support-banner">
                <div>
                    <span className="section-tag">WOMEN SUPPORT PORTAL</span>
                    <h2>Every woman deserves awareness, safety and support.</h2>
                    <p>
                        Find trusted information and useful resources.
                    </p>
                </div>

                <Link to="/resources" className="banner-btn">
                    View Resources →
                </Link>
            </section>
        </div>
    );
}

export default Home;
