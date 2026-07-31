import { getHealthStatus } from '../services/healthService.js';

export async function healthController(request, reply) {
  const status = getHealthStatus();
  return reply.status(200).send({
    success: true,
    message: 'Server is running',
    data: status
  });
}