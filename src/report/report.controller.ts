import { Controller, Get, Headers, UseInterceptors } from '@nestjs/common';
import { ReportService } from './report.service';
import { ResponseInterceptor } from 'src/interceptor/response/response.interceptor'; 

@Controller('trigger')
@UseInterceptors(ResponseInterceptor) 
export class ReportController {
  constructor(private readonly reportService: ReportService) {}

  @Get('daily-report')
  async triggerDailyReport(@Headers() headers: any) {
    const correlationId = headers['x-correlation-id'];
    return await this.reportService.triggerDailyReport(correlationId);
  }
}
