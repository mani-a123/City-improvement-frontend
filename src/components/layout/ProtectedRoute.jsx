import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '/src/context/AuthContext.jsx';

/**
 * Protects routes that require a user to be logged in.
 */
function ProtectedRoute({ children }) {
    const { isAuthenticated, loading } = useAuth();

    // 1. While the authentication status is being checked, display a loading message.
    // This prevents a flicker or premature redirect.
    if (loading) {
        return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</div>;
    }

    // 2. If loading is complete and the user is not authenticated, redirect to the login page.
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // 3. If loading is complete and the user is authenticated, show the requested page.
    return children;
}

export default ProtectedRoute;

