import { validate } from '@config/env.validation';
const valid = {
  NODE_ENV: 'test',
  PORT: '3001',
  API_PREFIX: 'api',
  API_VERSION: '1',
  CORS_ORIGINS: 'http://localhost:3000',
  DATABASE_URL: 'postgresql://localhost/demo',
  LOG_LEVEL: 'log',
};
it('parses port and defaults to no Swagger', () =>
  expect(validate(valid)).toMatchObject({ PORT: 3001, SWAGGER_ENABLED: false }));
it.each(['PORT', 'CORS_ORIGINS', 'DATABASE_URL', 'API_PREFIX'])('rejects missing %s', (field) => {
  expect(() => validate({ ...valid, [field]: undefined })).toThrow(field);
});
it('does not echo credentials', () =>
  expect(() => validate({ ...valid, DATABASE_URL: 'secret' })).toThrow(/^Invalid environment: DATABASE_URL$/));
