
import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Resources from "./pages/Resources";
import ResourceDetails from "./pages/ResourceDetails";
import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/Dashboard";

function App() {
    return (
        <>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/resources" element={<Resources />} />

                <Route
                    path="/resources/:id"
                    element={<ResourceDetails />}
                />

                <Route
                    path="/admin/login"
                    element={<AdminLogin />}
                />

                <Route element={<ProtectedRoute />}>
                    <Route
                        path="/admin/dashboard"
                        element={<Dashboard />}
                    />
                </Route>

                <Route
                    path="*"
                    element={
                        <main className="not-found">
                            <h1>404</h1>
                            <h2>Page Not Found</h2>
                            <a href="/">Back to Home</a>
                        </main>
                    }
                />
            </Routes>

            <Footer />
        </>
    );
}

export default App;
