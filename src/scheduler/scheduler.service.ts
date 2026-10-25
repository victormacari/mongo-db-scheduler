import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Scheduler } from './schemas/scheduler.schema';

import { CreateSchedulerPayload } from './payloads/create-scheduler.payload';

@Injectable()
export class SchedulerService {
  constructor(
    @InjectModel(Scheduler.name) private schedulerModel: Model<Scheduler>,
  ) {}

  async create(createSchedulerDto: CreateSchedulerPayload): Promise<Scheduler> {
    const createdScheduler = new this.schedulerModel(createSchedulerDto);
    return createdScheduler.save();
  }

  async findAll(): Promise<Scheduler[]> {
    return this.schedulerModel.find().exec();
  }
}
