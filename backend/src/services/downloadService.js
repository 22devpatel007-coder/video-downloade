import YTDlpWrap from 'yt-dlp-wrap';
import fs from 'fs';
import path from 'path';
import { resolvePlatform } from './platformService.js';
import { generateSafeFilename, safeJoin } from '../utils/fileHelpers.js';
import { env } from '../config/env.js';
import { mapYtDlpError } from '../utils/ytDlpErrors.js';
import { buildYtDlpContext, isValidFormatId } from '../utils/ytDlpArgs.js';

const ytDlpWrap = new YTDlpWrap.default();

export async function downloadMedia(url, formatId) {
  const platform = resolvePlatform(url); // throws if invalid/unsupported

  if (!isValidFormatId(formatId)) {
    const error = new Error('Invalid formatId.');
    error.statusCode = 422;
    throw error;
  }

  const outputDir = path.resolve(env.DOWNLOAD_DIR);
  fs.mkdirSync(outputDir, { recursive: true });

  const tempName = generateSafeFilename('media', 'mp4');
  const outputPath = safeJoin(outputDir, tempName);
  const { args, cleanup } = buildYtDlpContext(platform);

  try {
    await ytDlpWrap.execPromise([
      url,
      '-f', `${formatId}+bestaudio[ext=m4a]/${formatId}+bestaudio/${formatId}/best`,
      '--merge-output-format', 'mp4',
      '--postprocessor-args', 'Merger+ffmpeg:-c:v copy -c:a aac',
      '-o', outputPath,
      ...args
    ]);
  } catch (err) {
    console.error('RAW YT-DLP ERROR:', err.stderr || err.message);
    const { message, statusCode } = mapYtDlpError(err);
    const error = new Error(message);
    error.statusCode = statusCode;
    throw error;
  } finally {
    cleanup();
  }

  if (!fs.existsSync(outputPath)) {
    const error = new Error('Download failed. Please try again.');
    error.statusCode = 500;
    throw error;
  }

  return outputPath;
}

export function cleanupFile(filePath) {
  fs.unlink(filePath, () => {});
}