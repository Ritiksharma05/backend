import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for debugging
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('piksora_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  console.error('Request error:', error);
  return Promise.reject(error);
});

// Response interceptor for debugging
API.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Services
export const getServices = () => API.get('/services');
export const getAllServices = () => API.get('/services/all');
export const getService = (id) => API.get(`/services/${id}`);
export const createService = (data) => API.post('/services', data);
export const updateService = (id, data) => API.put(`/services/${id}`, data);
export const deleteService = (id) => API.delete(`/services/${id}`);

// Portfolio
export const getPortfolio = (params) => API.get('/portfolio', { params });
export const getAllPortfolio = () => API.get('/portfolio/all');
export const getPortfolioItem = (id) => API.get(`/portfolio/${id}`);
export const createPortfolio = (data) => API.post('/portfolio', data);
export const updatePortfolio = (id, data) => API.put(`/portfolio/${id}`, data);
export const deletePortfolio = (id) => API.delete(`/portfolio/${id}`);
export const uploadImage = (data) => API.post('/upload', data);
export const uploadImages = (data) => API.post('/upload/multiple', data);

// Bookings
export const getAvailableSlots = (date) => API.get('/bookings/available', { params: { date } });
export const getAllSlots = (params) => API.get('/bookings/all', { params });
export const bookSlot = (data) => API.post('/bookings/book', data);
export const createSlots = (data) => API.post('/bookings/slots', data);
export const updateSlot = (id, data) => API.put(`/bookings/${id}`, data);
export const deleteSlot = (id) => API.delete(`/bookings/${id}`);
export const getBookingStats = () => API.get('/bookings/stats/overview');

// Contact
export const getContact = () => API.get('/contact');
export const updateContact = (data) => API.put('/contact', data);

// Hero
export const getHero = () => API.get('/hero');
export const updateHero = (data) => API.put('/hero', data);

// Why Choose Us
export const getWhyChooseUs = () => API.get('/why-choose-us');
export const updateWhyChooseUs = (data) => API.put('/why-choose-us', data);

// Messages
export const getMessages = (params) => API.get('/messages', { params });
export const getMessage = (id) => API.get(`/messages/${id}`);
export const createMessage = (data) => API.post('/messages', data);
export const updateMessage = (id, data) => API.put(`/messages/${id}`, data);
export const deleteMessage = (id) => API.delete(`/messages/${id}`);
export const getMessageStats = () => API.get('/messages/stats/overview');

// Content
export const getContent = (section) => API.get(`/content/${section}`);
export const getAllContent = () => API.get('/content');
export const updateContent = (section, data) => API.put(`/content/${section}`, data);
export const deleteContent = (section) => API.delete(`/content/${section}`);

// Admin
export const loginAdmin = (data) => API.post('/admin/login', data);
export const registerAdmin = (data) => API.post('/admin/register', data);
export const getAdminProfile = () => API.get('/admin/profile');
export const setupAdmin = () => API.post('/admin/setup');

export default API;