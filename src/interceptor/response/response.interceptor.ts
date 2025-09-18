import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable, map, tap } from 'rxjs';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  private readonly logger = new Logger('ResponseInterceptor');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const correlationId = request.headers['x-correlation-id'] || this.generateCorrelationId();
    const method = request.method;
    const url = request.url;

    this.logger.log(`[${correlationId}] Incoming request: ${method} ${url}`);

    const now = Date.now();

    return next.handle().pipe(
      tap((data) => {
        this.logger.log(
          `[${correlationId}] Response for ${method} ${url} - ${Date.now() - now}ms`,
        );
      }),
      map((data) => ({
        status: 'success',
        message: 'Request completed successfully',
        correlationId,
        data,
      })),
    );
  }

  private generateCorrelationId(): string {
    return Math.random().toString(36).substring(2, 12);
  }
}
