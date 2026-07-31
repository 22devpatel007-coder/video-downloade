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

  const stream = fs.createReadStream(filePath);
  reply.header('Content-Type', 'video/mp4');
  reply.header('Content-Disposition', 'attachment; filename="download.mp4"');

  stream.on('close', () => cleanupFile(filePath));

  return reply.send(stream);
}