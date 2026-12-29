import { ConfigService } from '@nestjs/config';
export const databaseConfig = (c: ConfigService) => ({
  connectionString: c.getOrThrow<string>('DATABASE_URL'),
  connectionTimeoutMillis: 2000,
  query_timeout: 3000,
  max: 10,
});
