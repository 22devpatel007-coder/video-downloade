import fs from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';
import { env } from '../config/env.js';

const SAFE_FORMAT_ID_REGEX = /^[a-zA-Z0-9][a-zA-Z0-9._+-]*$/;

export function isValidFormatId(formatId) {
  return typeof formatId === 'string' && SAFE_FORMAT_ID_REGEX.test(formatId);
}

/**
 * Builds shared yt-dlp CLI arguments and a cleanup callback for any temporary
 * files created (such as a writable copy of a read-only cookies secret file).
 */
export function buildYtDlpContext(platform) {
  const args = ['--no-playlist', '--no-update'];
  let tempCookiesPath = null;

  if (env.YTDLP_JS_RUNTIMES) {
    args.push('--js-runtimes', env.YTDLP_JS_RUNTIMES);
  }

  if (platform === 'youtube' && env.YTDLP_PLAYER_CLIENTS) {
    args.push('--extractor-args', `youtube:player_client=${env.YTDLP_PLAYER_CLIENTS}`);
  }

  if (env.YTDLP_PROXY) {
    args.push('--proxy', env.YTDLP_PROXY);
  }

  if (env.YTDLP_COOKIES_PATH && fs.existsSync(env.YTDLP_COOKIES_PATH)) {
    const tempDir = path.resolve(env.TEMP_DIR);
    fs.mkdirSync(tempDir, { recursive: true });
    tempCookiesPath = path.join(tempDir, `cookies-${randomUUID()}.txt`);
    fs.copyFileSync(env.YTDLP_COOKIES_PATH, tempCookiesPath);
    fs.chmodSync(tempCookiesPath, 0o600);
    args.push('--cookies', tempCookiesPath);
  }

  const cleanup = () => {
    if (tempCookiesPath) {
      fs.unlink(tempCookiesPath, () => {});
      tempCookiesPath = null;
    }
  };

  return { args, cleanup };
}
