export function validateBody(schema) {
  return async (request, reply) => {
    const errors = schema(request.body || {});
    if (errors.length > 0) {
      return reply.status(422).send({
        success: false,
        message: errors[0]
      });
    }
  };
}

export function urlBodySchema(body) {
  const errors = [];
  if (!body.url || typeof body.url !== 'string') {
    errors.push('URL is required.');
  }
  return errors;
}