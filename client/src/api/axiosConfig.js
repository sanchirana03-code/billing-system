import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api', // Aapka backend URL
});

// Middleware for Axios: Har request ke saath Token bhejne ke liye
API.interceptors.request.use((req) => {
    const profileData = JSON.parse(localStorage.getItem('profileInfo'));
    if (profileData && profileData.token) {
        req.headers.Authorization = `Bearer ${profileData.token}`;
    }
    return req;
});

export default API;