import { Injectable } from '@nestjs/common';
import { HealthCheckService, HealthIndicatorService } from '@nestjs/terminus';
import { PrismaService } from '@modules/database/services/prisma.service';
@Injectable()
export class HealthService {
  constructor(
    private readonly db: PrismaService,
    private readonly checks: HealthCheckService,
    private readonly indicator: HealthIndicatorService,
  ) {}
  async ready() {
    await this.checks.check([
      async () => {
        const postgres = this.indicator.check('postgres');
        try {
          await this.db.ping();
          return postgres.up();
        } catch {
          return postgres.down();
        }
      },
    ]);
    return { status: 'ok' as const };
  }
}
