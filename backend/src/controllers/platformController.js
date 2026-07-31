import { resolvePlatform } from '../services/platformService.js';

export async function platformController(request, reply) {
  const { url } = request.body;
  const platform = resolvePlatform(url);

  return reply.status(200).send({
    success: true,
    data: { platform }
  });
}