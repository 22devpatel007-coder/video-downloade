import { healthController } from '../controllers/healthController.js';

export async function healthRoutes(fastify) {
  fastify.get('/health', healthController);
}