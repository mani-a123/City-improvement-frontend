// Make sure you have run: npm install jwt-decode
import { createContext, useState, useEffect, useContext } from 'react';
import { jwtDecode } from 'jwt-decode';
import * as api from '../api/index.js';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('authToken'));
    // Add a loading state to track the initial auth check
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (token) {
            try {
                const decodedUser = jwtDecode(token);
                setUser(decodedUser);
            } catch (error) {
                console.error("Invalid token on load:", error);
                // Clear out invalid token
                setUser(null);
                setToken(null);
                localStorage.removeItem('authToken');
            }
        }
        // Mark loading as false once the check is complete
        setLoading(false);
    }, [token]);

    const login = async (email, password) => {
        const { token: jwtToken } = await api.login(email, password);
        const decodedUser = jwtDecode(jwtToken);
        
        setToken(jwtToken);
        setUser(decodedUser);
        localStorage.setItem('authToken', jwtToken);
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('authToken');
    };

    const authValue = {
        user,
        token,
        isAuthenticated: !!token,
        isAdmin: user?.role === 'admin',
        loading, // <-- Provide the loading state to consumers
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={authValue}>
            {/* We no longer need !loading here, consumers will handle it */}
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}

