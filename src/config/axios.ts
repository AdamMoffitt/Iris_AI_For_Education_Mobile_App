import { store } from "@/store";
import { replaceTokens } from "@/store/slices/auth";
import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

api.interceptors.request.use((config) => {
    const accessToken = store.getState().auth.access_token;
    const refreshToken = store.getState().auth.refresh_token;
    if (accessToken && refreshToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
        config.headers["x-refresh-token"] = refreshToken;
    }
    return config;
});

api.interceptors.response.use((response) => {
    const newAccessToken = response.headers["x-new-access-token"];
    const newRefreshToken = response.headers["x-new-refresh-token"];
    if (newAccessToken && newRefreshToken) {
        store.dispatch(replaceTokens({ access_token: newAccessToken, refresh_token: newRefreshToken }));
    }

    // TODO: Update credits

    return response;
});

export default api;