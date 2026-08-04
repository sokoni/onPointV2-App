import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);

    // Mock login for MVP
    const login = async (email, password) => {
        setLoading(true);
        // TODO: Call API
        // Simulate API delay
        setTimeout(() => {
            // Mock user based on email (staff@onpoint.com for staff, organizer@onpoint.com for organizer)
            const role = email.includes('staff') ? 'STAFF' : 'ORGANIZER';
            setUser({ email, role, token: 'mock-jwt-token' });
            setLoading(false);
        }, 1000);
    };

    const signup = async (data) => {
        setLoading(true);
        // TODO: Call API
        setTimeout(() => {
            const { email, role } = data;
            setUser({ email, role, token: 'mock-jwt-token', ...data });
            setLoading(false);
        }, 1000);
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
