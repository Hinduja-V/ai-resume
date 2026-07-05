import axios from 'axios';

const api = axios.create({ baseURL: '/api', timeout: 30000 });

api.interceptors.request.use(config => {
  const token = localStorage.getItem('skillbridge_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('skillbridge_token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (data) => api.post('/auth/reset-password', data),
  me: () => api.get('/auth/me'),
};

export const userAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  getAnalytics: () => api.get('/users/analytics'),
  getDashboard: () => api.get('/users/dashboard'),
};

export const jobsAPI = {
  getJobs: (params) => api.get('/jobs', { params }),
  getJobById: (id) => api.get(`/jobs/${id}`),
  applyToJob: (id) => api.post(`/jobs/${id}/apply`),
  getRecommended: () => api.get('/jobs/recommended'),
};

export const internshipsAPI = {
  getInternships: (params) => api.get('/internships', { params }),
};

export const aiAPI = {
  analyzeResume: (data) => api.post('/ai/resume/analyze', data),
  analyzeSkillGap: (data) => api.post('/ai/skill-gap', data),
  generateRoadmap: (data) => api.post('/ai/roadmap', data),
  getInterviewQuestion: (data) => api.post('/ai/interview/question', data),
  evaluateAnswer: (data) => api.post('/ai/interview/evaluate', data),
  chat: (data) => api.post('/ai/chat', data),
};

export const notificationsAPI = {
  getAll: () => api.get('/notifications'),
  markRead: (id) => api.put(`/notifications/${id}/read`),
  markAllRead: () => api.put('/notifications/read-all'),
};

export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  getUsers: () => api.get('/admin/users'),
  getPendingJobs: () => api.get('/admin/jobs/pending'),
  approveJob: (id) => api.put(`/admin/jobs/${id}/approve`),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
};

export const codingAPI = {
  getProblems: (params) => api.get('/coding/problems', { params }),
  getProblem: (id) => api.get(`/coding/problems/${id}`),
  runCode: (data) => api.post('/coding/run', data),
};

export default api;
