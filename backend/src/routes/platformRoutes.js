import { platformController } from '../controllers/platformController.js';
import { validateBody, urlBodySchema } from '../validators/requestValidator.js';

export async function platformRoutes(fastify) {
  fastify.post('/detect', {
    preHandler: validateBody(urlBodySchema)
  }, platformController);
}