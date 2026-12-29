import { DocumentBuilder } from '@nestjs/swagger';
export const options = (version: string) => new DocumentBuilder().setTitle('LifeOS API').setVersion(version).build();
