export function mapFormats(rawFormats) {
  return rawFormats
    .filter((f) => f.vcodec !== 'none' || f.acodec !== 'none')
    .map((f) => ({
      id: f.format_id,
      quality: f.format_note || f.resolution || 'audio',
      extension: f.ext,
      filesize: f.filesize || f.filesize_approx || null,
      audio: f.acodec !== 'none'
    }))
    .filter((f) => f.quality && f.extension);
}