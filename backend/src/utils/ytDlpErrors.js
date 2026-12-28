export function mapYtDlpError(err) {
  const raw = String(err?.stderr || err?.message || '').toLowerCase();

  if (raw.includes('not a bot') || raw.includes('sign in to confirm')) {
    return {
      message: 'YouTube requires verification from this server. Please configure cookies on the backend or try again later.',
      statusCode: 503
    };
  }
  if (raw.includes('http error 429') || raw.includes('too many requests')) {
    return {
      message: 'Too many requests to the media platform. Please wait and try again.',
      statusCode: 429
    };
  }
  if (raw.includes('unsupported url')) {
    return { message: 'This URL is not supported.', statusCode: 400 };
  }
  if (raw.includes('private')) {
    return { message: 'This media is private.', statusCode: 403 };
  }
  if (
    raw.includes('requested format not available') ||
    raw.includes('requested format is not available')
  ) {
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