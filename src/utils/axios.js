import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  withCredentials: true,  
  headers: {
    'Content-Type': 'application/json',
  },
});


api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      
      if (error.response.status === 401) {
        window.location.href = '/login'; 
      }
      if (error.response.status === 403) {
        // window.location.href = '/unauthorized'; // Optionally handle forbidden
      }
    }
    return Promise.reject(error);
  }
);

export default api;
