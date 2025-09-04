import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import AuthForm from '../components/auth/AuthForm.jsx';

function LoginPage() {
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (credentials) => {
        // Prevent login submission if already loading
        if (isLoading) return;

        try {
            setError('');
            setIsLoading(true);
            await login(credentials.email, credentials.password);
            // On success, redirect to the homepage
            navigate('/');
        } catch (err) {
            // Display any error messages from the API
            setError(err.message || 'Failed to log in. Please check your credentials.');
        } finally {
            // Ensure loading is set to false after the attempt
            setIsLoading(false);
        }
    };

    return (
        <div>
          <h2 className="text-center text-violet-300 mt-10 font-semibold">
            Welcome Back
          </h2>
      
          <AuthForm
            formType="login"
            onSubmit={handleLogin}
            buttonText="Login"
            error={error}
            isLoading={isLoading}
          />
      
          <p className="text-center mt-4 text-violet-200">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="text-violet-400 font-semibold hover:underline">
              Register here
            </Link>
          </p>
        </div>
      );
      
      
}

export default LoginPage;

