import type { INestApplication } from '@nestjs/common';
import { SwaggerModule } from '@nestjs/swagger';
import { DOCS_PATH } from './swagger.constant';
import { options } from './swagger.options';
export function setupDocs(app: INestApplication, version: string) {
  SwaggerModule.setup(DOCS_PATH, app, SwaggerModule.createDocument(app, options(version)));
}
