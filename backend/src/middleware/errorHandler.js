export function errorHandler(error, request, reply) {
  const statusCode = error.statusCode || 500;

  const message =
    statusCode === 500
      ? 'Internal server error.'
      : error.message || 'Something went wrong.';

  if (statusCode === 500) {
    request.log.error(error);
  }

  reply.status(statusCode).send({
    success: false,
    message,
  });
}