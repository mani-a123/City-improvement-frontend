import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '/src/context/AuthContext.jsx'; // Corrected the import path

/**
 * A component to protect routes that require a user to be an admin.
 * It checks for both authentication and the 'admin' role.
 */
function AdminRoute({ children }) {
    const { isAuthenticated, isAdmin, loading } = useAuth();

    // 1. While the authentication status is being checked, display a loading message.
    // This prevents a flicker or premature redirect.
    if (loading) {
        return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</div>;
    }

    // 2. If loading is complete, check if the user is both logged in AND an admin.
    // If either of these conditions is false, redirect them to the homepage.
    if (!isAuthenticated || !isAdmin) {
        return <Navigate to="/" replace />;
    }

    // 3. If all checks pass, render the requested admin page.
    return children;
}

export default AdminRoute;

