import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { setup } from '../src/setup';
import { PrismaService } from '@modules/database/services/prisma.service';
jest.mock('@modules/database/services/prisma.service', () => ({ PrismaService: class {} }));
let app: INestApplication;
const ping = jest.fn();
beforeAll(async () => {
  Object.assign(process.env, {
    NODE_ENV: 'test',
    PORT: '3210',
    API_PREFIX: 'api',
    API_VERSION: '1',
    CORS_ORIGINS: 'http://localhost:4321',
    DATABASE_URL: 'postgresql://localhost/demo',
    LOG_LEVEL: 'error',
    SWAGGER_ENABLED: 'false',
  });
  const { AppModule } = await import('../src/app.module');
  const mod = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(PrismaService)
    .useValue({ ping })
    .compile();
  app = mod.createNestApplication();
  expect(setup(app)).toBe(3210);
  app.useLogger(false);
  await app.init();
});
afterAll(async () => {
  await app?.close();
});
it('allows configured origin and returns a request id', async () => {
  await request(app.getHttpServer())
    .get('/api/v1/health/live')
    .set('Origin', 'http://localhost:4321')
    .expect('Access-Control-Allow-Origin', 'http://localhost:4321')
    .expect('x-request-id', /.+/)
    .expect(200, { status: 'ok' });
});
it('does not grant other origins', async () => {
  const res = await request(app.getHttpServer()).get('/api/v1/health/live').set('Origin', 'https://example.org');
  expect(res.headers['access-control-allow-origin']).toBeUndefined();
});
it('disables docs', async () => {
  await request(app.getHttpServer()).get('/docs').expect(404);
});
it('checks postgres', async () => {
  await request(app.getHttpServer()).get('/api/v1/health/ready').expect(200, { status: 'ok' });
  expect(ping).toHaveBeenCalled();
});
it('redacts failures', async () => {
  ping.mockRejectedValueOnce(new Error('sensitive'));
  const res = await request(app.getHttpServer()).get('/api/v1/health/ready').expect(503);
  expect(res.text).not.toContain('sensitive');
});
