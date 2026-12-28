import YTDlpWrap from 'yt-dlp-wrap';
import { mapFormats } from '../utils/formatHelpers.js';
import { mapYtDlpError } from '../utils/ytDlpErrors.js';
import { buildYtDlpContext } from '../utils/ytDlpArgs.js';
import { resolvePlatform } from './platformService.js';

const ytDlpWrap = new YTDlpWrap.default();

export async function fetchMediaInfo(url) {
  const platform = resolvePlatform(url);
  const { args, cleanup } = buildYtDlpContext(platform);

  let raw;
  try {
    const stdout = await ytDlpWrap.execPromise([
      url,
      '--dump-single-json',
      '--no-warnings',
      ...args
    ]);
    const parsed = JSON.parse(stdout);
    raw = Array.isArray(parsed) ? parsed[0] : parsed;
  } catch (err) {
    console.error('RAW YT-DLP ERROR:', err.stderr || err.message);
    const { message, statusCode } = mapYtDlpError(err);
    const error = new Error(message);
    error.statusCode = statusCode;
    throw error;
  } finally {
    cleanup();
  }

  if (!raw || typeof raw !== 'object') {
    const error = new Error('Unable to retrieve media information.');
    error.statusCode = 404;
    throw error;
  }

  return {
    platform,
    title: raw.title,
    duration: raw.duration || null,
    thumbnail: raw.thumbnail || null,
    author: raw.uploader || raw.channel || null,
    formats: mapFormats(raw.formats || [])
  };
}