import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from '/src/context/AuthContext.jsx';
import * as api from '/src/api/index.js';
import IssueCard from '/src/components/issues/IssuesCard.jsx';
import IssueMap from '/src/components/issues/IssuesMap.jsx';

// The URL of your running backend server
const SOCKET_SERVER_URL = 'http://localhost:4000';

function HomePage() {
    const [issues, setIssues] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const { isAuthenticated } = useAuth();
    const [viewMode, setViewMode] = useState('list');

    // Effect to handle the real-time WebSocket connection
    useEffect(() => {
        // Establish a connection to the Socket.IO server
        const socket = io(SOCKET_SERVER_URL);

        // Listen for the 'new-issue' event broadcasted by the server
        socket.on('new-issue', (newIssue) => {
            // When a new issue is received, update the state by adding it
            // to the beginning of the current issues array.
            setIssues(currentIssues => [newIssue, ...currentIssues]);
        });

        // This is a cleanup function. React runs this when the component
        // is unmounted to prevent memory leaks.
        return () => {
            socket.disconnect();
        };
    }, []); // The empty array ensures this effect runs only once.

    // Effect to fetch the initial list of issues when the page loads
    useEffect(() => {
        const fetchInitialIssues = async () => {
            try {
                const fetchedIssues = await api.getIssues();
                setIssues(fetchedIssues);
            } catch (err) {
                setError('Failed to load issues. Please try again later.');
            } finally {
                setIsLoading(false);
            }
        };
        fetchInitialIssues();
    }, []);

    const handleVote = async (issueId) => {
        if (!isAuthenticated) {
            alert("You must be logged in to vote.");
            return;
        }
        try {
            const updatedIssue = await api.addVote(issueId);
            setIssues(currentIssues =>
                currentIssues.map(issue =>
                    issue.id === issueId ? { ...issue, votes: updatedIssue.votes } : issue
                )
            );
        } catch (err) {
            throw err;
        }
    };

    if (isLoading)
        return (
          <div className="text-center mt-12 text-violet-300">
            Loading issues...
          </div>
        );
      
      if (error)
        return (
          <div className="text-center mt-12 text-red-500">
            {error}
          </div>
        );
      
      return (
        <div className="max-w-[900px] mx-auto mt-8 px-4 text-violet-200">
          <h1 className="text-center text-violet-300 mb-8 text-3xl font-semibold">
            Community Issues
          </h1>
      
          <div className="text-center my-8">
            <button
              className={`px-5 py-2 mx-1 rounded border transition-all duration-300 text-sm
                ${
                  viewMode === 'list'
                    ? 'bg-violet-400 border-violet-400 text-white'
                    : 'bg-violet-900 border-violet-700 text-violet-200 hover:bg-violet-700 hover:border-violet-500'
                }`}
              onClick={() => setViewMode('list')}
            >
              List View
            </button>
      
            <button
              className={`px-5 py-2 mx-1 rounded border transition-all duration-300 text-sm
                ${
                  viewMode === 'map'
                    ? 'bg-violet-400 border-violet-400 text-white'
                    : 'bg-violet-900 border-violet-700 text-violet-200 hover:bg-violet-700 hover:border-violet-500'
                }`}
              onClick={() => setViewMode('map')}
            >
              Map View
            </button>
          </div>
      
          {viewMode === 'list' ? (
            <div>
              {issues.length > 0 ? (
                issues.map((issue) => (
                  <IssueCard key={issue.id} issue={issue} onVote={handleVote} />
                ))
              ) : (
                <p className="text-center text-violet-300">No issues reported yet.</p>
              )}
            </div>
          ) : (
            <IssueMap issues={issues} />
          )}
        </div>
      );
      
      
}

export default HomePage;

