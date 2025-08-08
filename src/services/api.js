import axios from 'axios';

const API_URL = 'http://localhost:8080/api'; 

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('Token attached to request:', token.substring(0, 20) + '...'); // Debug log
    }
    console.log('Making request to:', config.baseURL + config.url); // Debug log
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle token expiration
api.interceptors.response.use(
  (response) => {
    console.log('API Response received:', response.config.url, response.status); // Debug log
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.status, error.response?.data); // Debug log
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/signin', credentials),
  testAuth: () => api.get('/auth/test'),
};

// Cases API
export const casesAPI = {
  getAllCases: () => api.get('/cases'),
  getCasesByStatus: (status) => api.get(`/cases/status/${status}`),
  getCaseById: (id) => api.get(`/cases/${id}`),
  getDashboardStats: () => {
    console.log('Calling dashboard stats API...'); // Debug log
    return api.get('/cases/dashboard/stats');
  },
  deleteCase: (id) => api.delete(`/cases/${id}`),
};

// Triage API
export const triageAPI = {
  getTriagesByCaseId: (caseId) => api.get(`/triage/case/${caseId}`),
  getLatestTriageByCaseId: (caseId) => api.get(`/triage/case/${caseId}/latest`),
};

// Test API
export const testAPI = {
  publicContent: () => api.get('/test/all'),
  userContent: () => api.get('/test/user'),
  adminContent: () => api.get('/test/admin'),
};

export default api;