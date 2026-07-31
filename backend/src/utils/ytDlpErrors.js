export function mapYtDlpError(err) {
  const raw = (err.stderr || err.message || '').toLowerCase();

  if (raw.includes('private')) {
    return { message: 'This media is private.', statusCode: 403 };
  }
  if (raw.includes('requested format not available')) {
    return { message: 'Selected quality is no longer available.', statusCode: 422 };
  }
  if (raw.includes('unavailable') || raw.includes('removed') || raw.includes('deleted')) {
    return { message: 'Unable to retrieve media information.', statusCode: 404 };
  }
  if (raw.includes('geo') || raw.includes('not available in your country')) {
    return { message: 'This media is region restricted.', statusCode: 403 };
  }
  if (raw.includes('timed out') || raw.includes('timeout')) {
    return { message: 'Request timed out. Please try again.', statusCode: 504 };
  }

  return { message: 'Download failed. Please try again.', statusCode: 500 };
}