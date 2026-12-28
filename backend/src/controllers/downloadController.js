import fs from 'fs';
import { downloadMedia, cleanupFile } from '../services/downloadService.js';

export async function downloadController(request, reply) {
  const { url, formatId } = request.body;

  if (!url || typeof url !== 'string') {
    return reply.status(422).send({
      success: false,
      message: 'url is required.'
    });
  }

  if (!formatId || typeof formatId !== 'string') {
    return reply.status(422).send({
      success: false,
      message: 'formatId is required.'
    });
  }

  const filePath = await downloadMedia(url, formatId);

  let cleaned = false;
  const cleanupOnce = () => {
    if (cleaned) return;
    cleaned = true;
    cleanupFile(filePath);
  };

  const stream = fs.createReadStream(filePath);
  reply.header('Content-Type', 'video/mp4');
  reply.header('Content-Disposition', 'attachment; filename="download.mp4"');

  stream.on('close', cleanupOnce);
  stream.on('error', (err) => {
    request.log.error(err);
    cleanupOnce();
    if (!reply.raw.headersSent) {
      reply.status(500).send({
        success: false,
        message: 'Failed to stream download.'
      });
    } else {
      reply.raw.destroy(err);
    }
  });
  reply.raw.on('close', cleanupOnce);

  return reply.send(stream);
}