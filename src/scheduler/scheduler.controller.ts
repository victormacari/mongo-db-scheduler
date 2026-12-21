import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { CreateSchedulerPayload } from './payloads/create-scheduler.payload';
import { Scheduler } from './schemas/scheduler.schema';
import { SchedulerService } from './scheduler.service';
import { SchedulerAuthGuard } from './guards/scheduler-auth.guard';
import { ApiTags, ApiResponse } from '@nestjs/swagger';

@ApiTags('Reminders')
@Controller('api/reminders/schedule')
export class SchedulerController {
  constructor(private readonly schedulerService: SchedulerService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Added reminder',
  })
  @ApiResponse({ status: 400, description: 'Add reminder failed' })
  @UseGuards(SchedulerAuthGuard)
  async create(@Body() body: CreateSchedulerPayload): Promise<Scheduler> {
    return await this.schedulerService.create(body);
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'Get all reminders',
  })
  async findAll(): Promise<Scheduler[]> {
    return await this.schedulerService.findAll();
  }
}
