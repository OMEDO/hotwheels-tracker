import { Module } from '@nestjs/common';
import { HotwheelsController } from './hotwheels.controller';
import { HotwheelsService } from './hotwheels.service';

@Module({
  controllers: [HotwheelsController],
  providers: [HotwheelsService],
})
export class HotwheelsModule {}
