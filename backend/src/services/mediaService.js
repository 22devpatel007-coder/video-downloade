import YTDlpWrap from 'yt-dlp-wrap';
import { mapFormats } from '../utils/formatHelpers.js';
import { mapYtDlpError } from '../utils/ytDlpErrors.js';
import { resolvePlatform } from './platformService.js';

const ytDlpWrap = new YTDlpWrap.default();

export async function fetchMediaInfo(url) {
  const platform = resolvePlatform(url);

  let raw;
  try {
    raw = await ytDlpWrap.getVideoInfo(url, [
      url,
      '--extractor-args',
      'youtube:player_client=tv,mweb,web_safari,android_vr;player_skip=webpage,configs'
    ]);
  } catch (err) {
    console.error('RAW YT-DLP ERROR:', err.stderr || err.message);
    const { message, statusCode } = mapYtDlpError(err);
    const error = new Error(message);
    error.statusCode = statusCode;
    throw error;
  }

  if (!raw) {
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