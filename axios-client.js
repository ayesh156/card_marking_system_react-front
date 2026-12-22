import axios from "axios";
import Cookies from "js-cookie";

const axiosClient = axios.create({
  baseURL: `${import.meta.env.VITE_API_BASE_URL}/api`
});

// Add a request interceptor to include the JWT token from localStorage
axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('ACCESS_TOKEN');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Add a response interceptor to handle errors globally
axiosClient.interceptors.response.use((response) => {
  return response;
}, (error) => {
  const { response, config } = error;

  if (response) {
    if (response.status === 401) {
      const isLoginRequest = config?.url?.includes('/login');
      if (!isLoginRequest) {
        // Unauthorized: Clear auth state and redirect to login
        localStorage.removeItem('ACCESS_TOKEN');
        Cookies.remove('userEmail');
        Cookies.remove('classSelected');
        Cookies.remove('selectedClass');
        if (window.location.pathname !== '/') {
          window.location.href = '/';
        } else {
          window.location.reload();
        }
      }
    } else if (response.status === 404) {
      console.error("Resource not found");
    }
  }

  return Promise.reject(error);
});

export default axiosClient;
