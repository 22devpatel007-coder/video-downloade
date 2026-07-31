import { downloadController } from '../controllers/downloadController.js';
import { validateBody, urlBodySchema } from '../validators/requestValidator.js';

export async function downloadRoutes(fastify) {
  fastify.post('/media/download', {
    preHandler: validateBody(urlBodySchema)
  }, downloadController);
}