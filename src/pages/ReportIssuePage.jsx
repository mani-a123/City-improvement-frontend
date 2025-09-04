import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as api from '../api/index.js';

function ReportIssuePage() {
    // State for each form field
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('pothole'); // Default category
    const [photos, setPhotos] = useState([]);
    
    // State for location data and async operations
    const [location, setLocation] = useState(null);
    const [locationError, setLocationError] = useState('');
    const [submitError, setSubmitError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const navigate = useNavigate();

    // Function to get the user's current GPS coordinates
    const handleGetLocation = () => {
        if (!navigator.geolocation) {
            setLocationError('Geolocation is not supported by your browser.');
            return;
        }
        
        setIsLoading(true);
        setLocationError('');

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    lat: position.coords.latitude,
                    lon: position.coords.longitude,
                });
                setIsLoading(false);
            },
            () => {
                setLocationError('Unable to retrieve your location. Please enable location services.');
                setIsLoading(false);
            }
        );
    };

    // Function to handle the final form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!location) {
            setSubmitError('Please capture your location before submitting.');
            return;
        }

        // We use FormData because we are sending files (images)
        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('category', category);
        formData.append('lat', location.lat);
        formData.append('lon', location.lon);

        // Append all selected photos to the form data
        for (const photo of photos) {
            formData.append('photos', photo);
        }

        try {
            setSubmitError('');
            setIsLoading(true);
            await api.createIssue(formData);
            alert('Issue reported successfully!');
            navigate('/'); // Redirect to homepage
        } catch (err) {
            setSubmitError(err.message || 'Failed to submit issue. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };
    
    // Basic styling for the form
    return (
  <div className="max-w-xl mx-auto p-8 rounded-lg bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 border border-purple-700 shadow-lg text-gray-200">
    <h2 className="text-center mb-8 text-3xl font-semibold text-purple-300">
      Report a New Issue
    </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
            
      <div>
        <label htmlFor="title" className="block mb-2 font-semibold text-purple-400">
          Title
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full px-4 py-2 rounded-md bg-purple-900 border border-purple-700 text-purple-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>

      <div>
        <label htmlFor="description" className="block mb-2 font-semibold text-purple-400">
          Description
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          rows={4}
          className="w-full px-4 py-2 rounded-md bg-purple-900 border border-purple-700 text-purple-100 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-y"
        />
      </div>

      <div>
        <label htmlFor="category" className="block mb-2 font-semibold text-purple-400">
          Category
        </label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full px-4 py-2 rounded-md bg-purple-900 border border-purple-700 text-purple-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="pothole">Pothole</option>
          <option value="street_light">Street Light</option>
          <option value="garbage">Garbage</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="photos" className="block mb-2 font-semibold text-purple-400">
          Photos (up to 3)
        </label>
        <input
          id="photos"
          type="file"
          multiple
          accept="image/*"
          onChange={(e) => setPhotos(e.target.files)}
          className="w-full text-purple-300"
        />
      </div>

      <div>
        <label className="block mb-2 font-semibold text-purple-400">Location</label>
        <button
          type="button"
          onClick={handleGetLocation}
          disabled={isLoading}
          className="w-full py-2 rounded-md border border-purple-500 bg-transparent text-purple-400 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          {isLoading ? 'Getting Location...' : 'Get My Current Location'}
        </button>
        {location && (
          <p className="mt-2 text-green-400 font-semibold">
            Location captured: {location.lat.toFixed(4)}, {location.lon.toFixed(4)}
          </p>
        )}
        {locationError && (
          <p className="mt-2 text-red-500 font-semibold">{locationError}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-md transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? 'Submitting...' : 'Submit Report'}
      </button>

      {submitError && (
        <p className="mt-4 text-center text-red-500 font-semibold">{submitError}</p>
      )}
    </form>
  </div>
);

      
}

export default ReportIssuePage;

