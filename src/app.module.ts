import { Module, OnApplicationBootstrap } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ReportModule } from './report/report.module';
import { ReportService } from './report/report.service';

@Module({
  imports: [ReportModule, ReportModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements OnApplicationBootstrap {
  constructor(private readonly reportService: ReportService) {}

  async onApplicationBootstrap() {
    await this.reportService.triggerDailyReport();
  }
}