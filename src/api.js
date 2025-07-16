// api.js - API service for fetching data from FastAPI backend

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

// Generic API request function
const apiRequest = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} - ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API Request failed:', error);
    throw error;
  }
};

// Dashboard API functions
export const dashboardApi = {
  // Get dashboard statistics
  getDashboardStats: async () => {
    return await apiRequest('/api/dashboard/stats');
  },

  // Get all cases with pagination
  getCases: async (skip = 0, limit = 100) => {
    return await apiRequest(`/api/cases?skip=${skip}&limit=${limit}`);
  },

  // Get specific case by ID
  getCase: async (caseId) => {
    return await apiRequest(`/api/cases/${caseId}`);
  },

  // Create new case
  createCase: async (caseData) => {
    return await apiRequest('/api/cases', {
      method: 'POST',
      body: JSON.stringify(caseData),
    });
  },

  getCaseAiTriage: async (caseId) => {
    const response = await apiRequest(`/api/cases/${caseId}/ai-triage`);
    // Return first triage item or null if empty
    return response && response.length > 0 ? response[0] : null;
},

  // Create AI triage
  createAiTriage: async (triageData) => {
    return await apiRequest('/api/ai-triage', {
      method: 'POST',
      body: JSON.stringify(triageData),
    });
  },
};

export default dashboardApi;