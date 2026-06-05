import { FastifyInstance, RouteShorthandOptions } from 'fastify';

const getTitleOpts: RouteShorthandOptions = {
  schema: {
    response: {
      200: {
        type: 'object',
        properties: {
          title: { type: 'string' },
        },
      },
    },
  },
};

export async function appConfigRoutes(fastify: FastifyInstance) {
  fastify.get('/api/title', getTitleOpts, async () => {
    return { title: 'PolyShopping' };
  });
}
