import { mediaInfoController } from '../controllers/mediaController.js';
import { validateBody, urlBodySchema } from '../validators/requestValidator.js';

export async function mediaRoutes(fastify) {
  fastify.post('/media/info', {
    preHandler: validateBody(urlBodySchema)
  }, mediaInfoController);
}