import { CallHandler, ExecutionContext, Logger, NestInterceptor } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { Request, Response } from 'express';
export class RequestInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP');
  intercept(context: ExecutionContext, next: CallHandler) {
    const http = context.switchToHttp();
    const response = http.getResponse<Response>();
    const request = http.getRequest<Request>();
    const id = randomUUID();
    const start = Date.now();
    response.setHeader('x-request-id', id);
    response.once('finish', () =>
      this.logger.log({ id, method: request.method, status: response.statusCode, durationMs: Date.now() - start }),
    );
    return next.handle();
  }
}
