import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { HydratedDocument } from 'mongoose';
import { Channel } from '../enums/channel.enum';

export type SchedulerDocument = HydratedDocument<Scheduler>;

@Schema()
export class Scheduler {
  @Prop({ required: true, enum: Channel })
  channel!: Channel;

  @Prop({ required: true })
  message!: string;

  @Prop({ type: Date, required: false })
  time?: Date;

  @Prop()
  email?: string;

  @Prop({ type: Date, required: false })
  sent_at?: Date;

  @Prop({ type: Date, required: false })
  failed_at?: Date;
}

export const SchedulerSchema = SchemaFactory.createForClass(Scheduler);
