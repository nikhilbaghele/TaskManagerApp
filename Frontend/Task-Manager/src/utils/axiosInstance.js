import axios from "axios";
import { BASE_URL } from "./apiPaths";


const axiosInstance = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
    }
})

//Request Interceptor
axiosInstance.interceptors.request.use(
    (config) => {
        const accessToken = localStorage.getItem("token")
        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`
        }

        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

//Response Interceptor
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            const status = error.response.status;

            if (status === 401) {
                // Token expired or invalid
                localStorage.removeItem("token");
                window.location.href = "/login";
            } else if (status === 403) {
                console.error("Access denied. You don’t have permission.");
            } else if (status === 500) {
                console.error("Server error, Please try again");
            }
        } else if (error.code === "ECONNABORTED") {
            console.error("Request timeout. Please try again");
        }

        return Promise.reject(error);
    }
);


export default axiosInstance