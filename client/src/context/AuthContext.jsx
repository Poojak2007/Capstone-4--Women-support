
import React, { createContext, useContext, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(null);
    const [admin, setAdmin] = useState(null);

    const login = async (email, password) => {
        const data = await api.login({ email, password });

        if (!data.token) {
            throw new Error(data.message || "Invalid login response");
        }

        setToken(data.token);
        setAdmin(data.admin || null);

        return data;
    };

    const logout = () => {
        setToken(null);
        setAdmin(null);
    };

    return (
        <AuthContext.Provider
            value={{
                token,
                admin,
                isAuthenticated: Boolean(token),
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
};
