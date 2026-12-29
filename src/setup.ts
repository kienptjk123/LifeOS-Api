import { INestApplication, ValidationPipe, VersioningType, type LogLevel } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import helmet from 'helmet';
import { settings } from '@config/app.config';
import { HttpErrorFilter } from '@shared/common/filters/http-error.filter';
import { RequestInterceptor } from '@shared/common/interceptors/request.interceptor';
import { setupDocs } from './swagger';
export function setup(app: INestApplication) {
  const config = settings(app.get(ConfigService));
  const levels: LogLevel[] = ['error', 'warn', 'log', 'debug'];
  app.useLogger(levels.slice(0, levels.indexOf(config.level as LogLevel) + 1));
  app.use(helmet());
  app.enableCors({ origin: config.origins });
  app.setGlobalPrefix(config.prefix);
  app.enableVersioning({ type: VersioningType.URI, defaultVersion: config.version });
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true, forbidNonWhitelisted: true }));
  app.useGlobalFilters(new HttpErrorFilter());
  app.useGlobalInterceptors(new RequestInterceptor());
  if (config.swagger) setupDocs(app, config.version);
  return config.port;
}
