import axios from "axios";

const Url = "http://localhost:3000";

export const publicRequest = axios.create({
  baseURL: Url
});

export const verify = axios.create({
  baseURL: Url
});

verify.interceptors.request.use(
  (config) => {
    const persist = localStorage.getItem('persist:learning');
    if (persist) {
      const parsed = JSON.parse(persist);
      if (parsed.learn) {
        const learn = JSON.parse(parsed.learn);
        const token = learn?.info?.token;
        if (token) {
          config.headers.token = token; // or `Bearer ${token}`
        }
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);
