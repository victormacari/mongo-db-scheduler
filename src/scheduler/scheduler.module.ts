import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { Scheduler, SchedulerSchema } from './schemas/scheduler.schema';
import { SchedulerService } from './scheduler.service';
import { SchedulerController } from './scheduler.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Scheduler.name, schema: SchedulerSchema },
    ]),
  ],
  controllers: [SchedulerController],
  providers: [SchedulerService],
  exports: [SchedulerService],
})
export class SchedulerModule {}
