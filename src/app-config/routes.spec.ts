import { describe, it, expect, beforeEach } from 'vitest';
import Fastify, { FastifyInstance } from 'fastify';
import { appConfigRoutes } from './routes.js';

describe('App Config Routes', () => {
  let app: FastifyInstance;

  beforeEach(async () => {
    app = Fastify();
    await app.register(appConfigRoutes);
    await app.ready();
  });

  describe('GET /api/title', () => {
    it('should return the app title', async () => {
      const response = await app.inject({
        method: 'GET',
        url: '/api/title',
      });

      expect(response.statusCode).toBe(200);
      const body = JSON.parse(response.body);
      expect(body.title).toBe('PolyShopping');
    });
  });
});
