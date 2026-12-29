import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { envFilePath, validate } from '@config/env.validation';
import { HealthModule } from '@modules/health/health.module';
@Module({ imports: [ConfigModule.forRoot({ isGlobal: true, envFilePath, validate, cache: true }), HealthModule] })
export class AppModule {}
