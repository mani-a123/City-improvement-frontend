import React, { useState, useEffect } from 'react';
import * as api from '../api/index.js';

/**
 * A small component to display a single statistic.
 */
function StatCard({ title, value }) {
    const cardStyle = {
        background: '#fff',
        padding: '1.5rem',
        borderRadius: '8px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        textAlign: 'center',
        flex: 1,
        minWidth: '150px'
    };
    const valueStyle = { fontSize: '2.5rem', fontWeight: 'bold', color: '#3498db', margin: '0' };
    const titleStyle = { fontSize: '1rem', color: '#7f8c8d', margin: '0' };
    
    return (
        <div style={cardStyle}>
            <p style={valueStyle}>{value}</p>
            <h3 style={titleStyle}>{title}</h3>
        </div>
    );
}

/**
 * The main dashboard page for administrators.
 * Displays summary stats and a table for managing issues.
 */
function AdminDashboard() {
    const [stats, setStats] = useState(null);
    const [issues, setIssues] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch both summary stats and all issues when the component mounts.
    useEffect(() => {
        const fetchAdminData = async () => {
            try {
                // Use Promise.all to fetch both sets of data concurrently for efficiency.
                const [summaryStats, allIssues] = await Promise.all([
                    api.getSummaryStats(),
                    api.getIssues()
                ]);
                setStats(summaryStats);
                setIssues(allIssues);
            } catch (err) {
                setError('You do not have permission to view this page or the server is down.');
            } finally {
                setIsLoading(false);
            }
        };
        fetchAdminData();
    }, []);

    // Handles the status change when an admin selects a new status from the dropdown.
    const handleStatusChange = async (issueId, newStatus) => {
        try {
            // Call the API to update the status in the database.
            await api.updateIssueStatus(issueId, newStatus);
            // Update the status in our local state to give the admin instant UI feedback.
            setIssues(currentIssues =>
                currentIssues.map(issue =>
                    issue.id === issueId ? { ...issue, status: newStatus } : issue
                )
            );
        } catch (error) {
            // If the API call fails, inform the admin.
            alert(`Failed to update status: ${error.message}`);
        }
    };

    if (isLoading) return <div className="text-center mt-12">Loading admin data...</div>;
if (error) return <div className="text-center mt-12 text-red-500">{error}</div>;

const totalIssues = stats?.statuses.reduce((acc, curr) => acc + parseInt(curr.count, 10), 0) || 0;

return (
  <div className="max-w-[1200px] mx-auto mt-8 px-4 text-violet-200">
    <h1 className="text-center text-violet-300 mb-8 font-extrabold text-3xl">
      Admin Dashboard
    </h1>

    {/* Statistics Section */}
    <div className="flex flex-wrap justify-center gap-6 mb-12">
      <StatCard title="Total Issues" value={totalIssues} />
      {stats?.statuses.map((status) => (
        <StatCard
          key={status.status}
          title={status.status.replace('_', ' ')}
          value={status.count}
        />
      ))}
    </div>

    {/* Issue Management Table Section */}
    <h2 className="text-center text-violet-300 mb-4 font-semibold text-2xl">
      Manage Issues
    </h2>

    <div className="overflow-x-auto bg-violet-900 rounded-lg p-4 shadow-[0_0_15px_rgba(140,121,255,0.3)]">
      <table className="w-full border-collapse text-violet-200 mt-4">
        <thead className="bg-violet-800 border-b-2 border-violet-700">
          <tr>
            <th className="text-left px-3 py-2 text-violet-300 font-semibold">Title</th>
            <th className="text-left px-3 py-2 text-violet-300 font-semibold">Category</th>
            <th className="text-center px-3 py-2 text-violet-300 font-semibold">Votes</th>
            <th className="w-[150px] px-3 py-2 text-violet-300 font-semibold">Status</th>
          </tr>
        </thead>
        <tbody>
          {issues.map((issue) => (
            <tr key={issue.id} className="border-b border-violet-700">
              <td className="px-3 py-2">{issue.title}</td>
              <td className="px-3 py-2">{issue.category}</td>
              <td className="text-center px-3 py-2">{issue.votes}</td>
              <td className="px-3 py-2">
                <select
                  value={issue.status}
                  onChange={(e) => handleStatusChange(issue.id, e.target.value)}
                  className="w-full p-1 rounded border border-violet-700 bg-violet-800 text-violet-200 font-semibold outline-none"
                >
                  <option value="open">Open</option>
                  <option value="in_progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

      
}

export default AdminDashboard;

