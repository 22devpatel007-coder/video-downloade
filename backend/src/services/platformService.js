import { isValidUrlFormat, detectPlatform } from '../validators/urlValidator.js';

export function resolvePlatform(url) {
  if (!isValidUrlFormat(url)) {
    const error = new Error('Please enter a valid URL.');
    error.statusCode = 400;
    throw error;
  }

  const platform = detectPlatform(url);
  if (!platform) {
    const error = new Error('This platform is not supported.');
    error.statusCode = 400;
    throw error;
  }

  return platform;
}