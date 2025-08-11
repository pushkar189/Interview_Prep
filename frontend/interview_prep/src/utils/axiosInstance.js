import axios from 'axios';
import { BASE_URL } from './apiPaths';

const axiosInstance = axios.create({
    baseURL: BASE_URL,
    timeout: 30000, // 10 seconds timeout
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

axiosInstance.interceptors.request.use(
    (config) => {
        const accessToken = localStorage.getItem("token");
        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response ) {
            if(error.response.status === 401) {
                //Redirect to login or show unauthorized message
                window.location.href = '/';
            }
            else if( error.response.status === 500) {
                console.error("Server Error, please try again later");
            }
        }
        else if(error.code === 'ECONNABORTED') {
            console.error("Request timed out, please try again later");
        }

        return Promise.reject(error);
    }
);

export default axiosInstance;