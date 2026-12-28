import { randomUUID } from 'crypto';
import path from 'path';

export function generateSafeFilename(title, extension) {
  const cleaned = (title || 'download')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .slice(0, 100);
  return `${cleaned || 'download'}-${randomUUID().slice(0, 8)}.${extension}`;
}

export function safeJoin(baseDir, filename) {
  const resolvedBase = path.resolve(baseDir);
  const resolvedPath = path.resolve(baseDir, filename);
  if (!resolvedPath.startsWith(resolvedBase + path.sep)) {
    throw new Error('Invalid file path.');
  }
  return resolvedPath;
}