import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type SchedulerDocument = HydratedDocument<Scheduler>;

@Schema()
export class Scheduler {
  @Prop({ required: true })
  channel!: string;

  @Prop({ required: true })
  message!: string;

  @Prop({ type: Date, required: false })
  time?: Date;

  @Prop()
  email?: string;
}

export const SchedulerSchema = SchemaFactory.createForClass(Scheduler);
