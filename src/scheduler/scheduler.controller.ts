import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { CreateSchedulerPayload } from './payloads/create-scheduler.payload';
import { Scheduler } from './schemas/scheduler.schema';
import { SchedulerService } from './scheduler.service';
import { SchedulerAuthGuard } from './guards/scheduler-auth.guard';
import { ApiTags, ApiResponse, ApiHeader } from '@nestjs/swagger';

@ApiTags('Reminders')
@Controller('api/reminders/schedule')
export class SchedulerController {
  constructor(private readonly schedulerService: SchedulerService) {}

  @Post()
  @UseGuards(SchedulerAuthGuard)
  @ApiHeader({
    name: 'X-SCHEDULER-HEADER',
    description: 'A scheduler secret',
    required: true,
    example: 'secret!',
  })
  @ApiResponse({
    status: 201,
    description: 'Added reminder',
  })
  @ApiResponse({ status: 400, description: 'Bad request. Validation Error' })
  @ApiResponse({ status: 401, description: 'Missing scheduler header' })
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
