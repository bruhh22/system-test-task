import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL, // Replace with your actual backend URL
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor to attach JWT token to headers for every request
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;