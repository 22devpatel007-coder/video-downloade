import dotenv from 'dotenv';
dotenv.config();

export const env = {
  PORT: Number(process.env.PORT) || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:3000',
  RATE_LIMIT_MAX: Number(process.env.RATE_LIMIT_MAX) || 100,
  RATE_LIMIT_WINDOW: process.env.RATE_LIMIT_WINDOW || '15 minutes',
  DOWNLOAD_RATE_LIMIT_MAX: Number(process.env.DOWNLOAD_RATE_LIMIT_MAX) || 10,
  DOWNLOAD_RATE_LIMIT_WINDOW: process.env.DOWNLOAD_RATE_LIMIT_WINDOW || '1 minute',
  MAX_URL_LENGTH: Number(process.env.MAX_URL_LENGTH) || 2048,
  REQUEST_TIMEOUT: Number(process.env.REQUEST_TIMEOUT) || 30000,
  DOWNLOAD_DIR: process.env.DOWNLOAD_DIR || './src/downloads',
  TEMP_DIR: process.env.TEMP_DIR || './src/temp',
  LOG_DIR: process.env.LOG_DIR || './src/logs',
  YTDLP_COOKIES_PATH: process.env.YTDLP_COOKIES_PATH || '',
  YTDLP_PROXY: process.env.YTDLP_PROXY || '',
  YTDLP_PLAYER_CLIENTS: process.env.YTDLP_PLAYER_CLIENTS || '',
  YTDLP_JS_RUNTIMES: process.env.YTDLP_JS_RUNTIMES || ''
};