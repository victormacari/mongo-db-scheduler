import { Controller, Get, Post, Body } from '@nestjs/common';
import { CreateSchedulerPayload } from './payloads/create-scheduler.payload';
import { Scheduler } from './schemas/scheduler.schema';
import { SchedulerService } from './scheduler.service';

@Controller('api/reminder/schedule')
export class SchedulerController {
  constructor(private readonly schedulerService: SchedulerService) {}

  @Post()
  async create(@Body() body: CreateSchedulerPayload): Promise<Scheduler> {
    return await this.schedulerService.create(body);
  }

  @Get()
  async findAll(): Promise<Scheduler[]> {
    return await this.schedulerService.findAll();
  }
}
