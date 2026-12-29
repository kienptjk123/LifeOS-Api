import { ConfigService } from '@nestjs/config';
export function settings(c: ConfigService) {
  return {
    port: c.getOrThrow<number>('PORT'),
    prefix: c.getOrThrow<string>('API_PREFIX'),
    version: c.getOrThrow<string>('API_VERSION'),
    origins: c
      .getOrThrow<string>('CORS_ORIGINS')
      .split(',')
      .map((s) => s.trim()),
    swagger: c.getOrThrow<boolean>('SWAGGER_ENABLED'),
    level: c.getOrThrow<string>('LOG_LEVEL'),
  };
}
