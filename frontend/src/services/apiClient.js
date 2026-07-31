import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

const RATE_LIMIT_MESSAGE = 'Too many requests. Please wait a moment and try again.';

async function extractErrorMessage(error) {
  if (error.response?.status === 429) {
    return RATE_LIMIT_MESSAGE;
  }

  const data = error.response?.data;

  // Blob error bodies (from responseType: 'blob' requests) need manual parsing.
  if (data instanceof Blob) {
    try {
      const text = await data.text();
      const parsed = JSON.parse(text);
      return parsed.message || 'Download failed. Please try again.';
    } catch {
      return 'Download failed. Please try again.';
    }
  }

  return data?.message || 'Network error. Please try again.';
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const message = await extractErrorMessage(error);
    return Promise.reject(new Error(message));
  }
);