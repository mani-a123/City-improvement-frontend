// The base URL of your backend API.
// api/index.js or wherever you define your API URLs
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

console.log(BASE_URL);

export const fetchIssues = async () => {
    const response = await fetch(`${BASE_URL}/issues`);
    const data = await response.json();
    return data;
};


/**
 * A centralized request handler function.
 * It simplifies API calls by handling token authentication,
 * content types (JSON vs. FormData), and error formatting.
 *
 * @param {string} endpoint - The API endpoint to call (e.g., '/issues').
 * @param {string} [method='GET'] - The HTTP method.
 * @param {object|FormData} [body=null] - The request body for POST/PATCH requests.
 * @returns {Promise<any>} The JSON response from the API.
 */
async function request(endpoint, method = 'GET', body = null) {
    const config = {
        method,
        headers: {},
    };

    const token = localStorage.getItem('authToken');
    if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
    }

    if (body) {
        // If the body is FormData, the browser automatically sets the
        // 'Content-Type' header with the correct boundary.
        // Otherwise, we explicitly set it to 'application/json'.
        if (body instanceof FormData) {
            config.body = body;
        } else {
            config.headers['Content-Type'] = 'application/json';
            config.body = JSON.stringify(body);
        }
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, config);
    const responseData = await response.json();

    if (!response.ok) {
        // If the API returns an error, throw it so our components can handle it.
        throw new Error(responseData.error || 'An unexpected API error occurred.');
    }

    return responseData;
}

// --- API Service Functions ---
// Each function corresponds to a specific backend endpoint.

// 1. AUTHENTICATION
export const login = (email, password) => request('/auth/login', 'POST', { email, password });
export const register = (name, email, password) => request('/auth/register', 'POST', { name, email, password });

// 2. ISSUES
/**
 * Fetches issues from the API.
 * @param {object} [filters={}] - Optional filters like category, status, page, etc.
 * @returns {Promise<Array>} A list of issues.
 */
export const getIssues = (filters = {}) => {
    const query = new URLSearchParams(filters).toString();
    return request(`/issues?${query}`);
};

export const createIssue = (formData) => request('/issues', 'POST', formData);

export const updateIssueStatus = (issueId, status) => request(`/issues/${issueId}/status`, 'PATCH', { status });
//export const updateIssueStatus = (id, status) => apiRequest('PATCH', `/issues/${id}/status`, { status });
// 3. VOTES
export const addVote = (issueId) => request(`/votes/${issueId}`, 'POST');
export const removeVote = (issueId) => request(`/votes/${issueId}`, 'DELETE');
export const getVotesForIssue = (issueId) => request(`/votes/${issueId}`);

// 4. STATISTICS
export const getHeatmapData = () => request('/stats/heatmap');
export const getSummaryStats = () => request('/stats/summary');
