import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class ReportService {
  private readonly logger = new Logger(ReportService.name);
  private readonly url = process.env.URL;
  private readonly secretKey = process.env.SECRET_KEY;

  async triggerDailyReport(correlationId: string): Promise<any> {
  try {
    const response = await axios.get(this.url, {
      headers: {
         correlationId,
        'secret_key': this.secretKey,
      },
      timeout: 10000,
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
