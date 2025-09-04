import React, { useState } from 'react';

/**
 * A reusable form component for both login and registration.
 * @param {object} props
 * @param {string} props.formType - Can be 'login' or 'register'.
 * @param {function} props.onSubmit - The function to call when the form is submitted.
 * @param {string} props.buttonText - The text for the submit button.
 * @param {string} props.error - An error message to display, if any.
 * @param {boolean} props.isLoading - Whether the form is currently submitting.
 */
function AuthForm({ formType, onSubmit, buttonText, error, isLoading }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const credentials = { email, password };
        if (formType === 'register') {
            credentials.name = name;
        }
        onSubmit(credentials);
    };

    // Basic styling for the form elements
    return (
        <div className="max-w-md mx-auto mt-10 p-8 rounded-lg bg-[#1a1a2e] text-gray-200">
          <form onSubmit={handleSubmit}>
            {formType === "register" && (
              <div className="mb-6">
                <label htmlFor="name" className="block mb-2 text-gray-400 font-semibold">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-3 py-3 rounded-md border border-[#4a4a5e] bg-[#2a2a3e] text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>
            )}
      
            <div className="mb-6">
              <label htmlFor="email" className="block mb-2 text-gray-400 font-semibold">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3 py-3 rounded-md border border-[#4a4a5e] bg-[#2a2a3e] text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
      
            <div className="mb-6">
              <label htmlFor="password" className="block mb-2 text-gray-400 font-semibold">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-3 py-3 rounded-md border border-[#4a4a5e] bg-[#2a2a3e] text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
      
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-md bg-violet-600 hover:bg-violet-700 text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {isLoading ? "Loading..." : buttonText}
            </button>
      
            {error && (
              <p className="mt-4 text-center text-pink-400 font-semibold">
                {error}
              </p>
            )}
          </form>
        </div>
      );
      
}

export default AuthForm;
