import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/apiConfig';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const handleUnauthorized = () => {
            logout();
        };

        window.addEventListener('unauthorized', handleUnauthorized);

        // Initial hydration if token exists 
        // Usually would call a /me route here, but for now we assume valid until proven otherwise
        if (token) {
            // Assume logged in
        }

        setLoading(false);

        return () => {
            window.removeEventListener('unauthorized', handleUnauthorized);
        };
    }, [token]);

    const login = async (username, password) => {
        try {
            const response = await api.post('/auth/login', { username, password });
            const { token: newToken, user: newUser } = response.data;

            setUser(newUser);
            setToken(newToken);
            localStorage.setItem('token', newToken);
            return true;
        } catch (error) {
            console.error('Login error:', error);
            return false;
        }
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('token');
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated: !!token }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
