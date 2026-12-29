import { Module } from '@nestjs/common';
import { TerminusModule } from '@nestjs/terminus';
import { DatabaseModule } from '@modules/database/database.module';
import { HealthController } from './controllers/health.controller';
import { HealthService } from './services/health.service';
@Module({ imports: [DatabaseModule, TerminusModule], controllers: [HealthController], providers: [HealthService] })
export class HealthModule {}
