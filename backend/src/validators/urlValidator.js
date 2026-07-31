import { env } from '../config/env.js';

const YOUTUBE_REGEX = /^(https?:\/\/)?(www\.)?(youtube\.com\/(watch\?v=|shorts\/)|youtu\.be\/)[\w-]+/i;
const INSTAGRAM_REGEX = /^(https?:\/\/)?(www\.)?instagram\.com\/(reel|p|reels)\/[\w-]+/i;

export function isValidUrlFormat(url) {
  if (typeof url !== 'string') return false;
  if (url.length === 0 || url.length > env.MAX_URL_LENGTH) return false;

  try {
    new URL(url.startsWith('http') ? url : `https://${url}`);
    return true;
  } catch {
    return false;
  }
}

export function detectPlatform(url) {
  if (YOUTUBE_REGEX.test(url)) return 'youtube';
  if (INSTAGRAM_REGEX.test(url)) return 'instagram';
  return null;
}