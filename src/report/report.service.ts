import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import { randomUUID } from 'crypto';

@Injectable()
export class ReportService {
  private readonly logger = new Logger(ReportService.name);
  private readonly url = process.env.URL;
  private readonly secretKey = process.env.SECRET_KEY;

  async triggerDailyReport(headers?: Record<string, any>): Promise<any> {
    const correlationId = headers?.['x-correlation-id'] ?? randomUUID();
    try {
      const response = await axios.get(this.url, {
        headers: {
          correlationId,
          'secret_key': this.secretKey,
        },
        timeout: 0,
      });

      this.logger.log(`[${correlationId}] API triggered successfully: ${response.status}`);

      return {
        apiStatus: response.status,
        responseData: response.data,
      };
    } catch (error: any) {
      this.logger.error(`[${correlationId}] Failed to trigger API: ${error.message}`);
      throw new Error(error.response?.data?.message || error.message);
    }
  }

}
