import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import * as api from '/src/api/index.js'; // We use the api service directly for registration
import AuthForm from '/src/components/auth/AuthForm.jsx';

function RegisterPage() {
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleRegister = async (credentials) => {
        try {
            setError('');
            setIsLoading(true);
            await api.register(credentials.name, credentials.email, credentials.password);
            alert('Registration successful! Please log in.');
            navigate('/login'); // Redirect to login page after registration
        } catch (err) {
            setError(err.message || 'Failed to register. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div>
            <h2 style={{ textAlign: 'center' }}>Register</h2>
            <AuthForm
                formType="register"
                onSubmit={handleRegister}
                buttonText="Register"
                error={error}
                isLoading={isLoading}
            />
            <p style={{ textAlign: 'center' }}>
                Already have an account? <Link to="/login">Login here</Link>
            </p>
        </div>
    );
}

export default RegisterPage;

