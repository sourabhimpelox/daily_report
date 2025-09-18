import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const { method, url, headers } = request;
    const correlationId = headers['x-correlation-id'] || 'N/A';

    this.logger.log(`[${correlationId}] Incoming request: ${method} ${url}`);

    const now = Date.now();
    return next.handle().pipe(
      tap((response) => {
        this.logger.log(
          `[${correlationId}] Response for ${method} ${url} - ${Date.now() - now}ms`,
        );
      }),
    );
  }
}
