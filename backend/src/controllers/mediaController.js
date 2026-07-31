import { fetchMediaInfo } from '../services/mediaService.js';

export async function mediaInfoController(request, reply) {
  const { url } = request.body;
  const data = await fetchMediaInfo(url);

  return reply.status(200).send({
    success: true,
    data
  });
}