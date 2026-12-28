import { apiClient } from './apiClient';

export async function detectPlatform(url) {
  const { data } = await apiClient.post('/detect', { url });
  return data.data; // { platform }
}

export async function fetchMediaInfo(url) {
  await detectPlatform(url);
  const { data } = await apiClient.post('/media/info', { url });
  return data.data; // { platform, title, duration, thumbnail, author, formats }
}

export async function downloadMedia(url, formatId) {
  const response = await apiClient.post(
    '/media/download',
    { url, formatId },
    { responseType: 'blob', timeout: 120000 }
  );
  return response.data; // blob for browser download
}