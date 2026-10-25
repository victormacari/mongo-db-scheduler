import {
  IsISO8601,
  IsString,
  IsNotEmpty,
  MaxLength,
  ValidateIf,
  IsEmail,
  IsEnum,
  IsOptional,
} from 'class-validator';
import { Channel } from '../enums/channel.enum';

export class CreateSchedulerPayload {
  @IsNotEmpty()
  @IsEnum(Channel)
  channel!: Channel;

  @IsString()
  @IsNotEmpty()
  @MaxLength(256)
  message!: string;

  @IsOptional()
  @IsISO8601()
  time?: string;

  @IsNotEmpty()
  @ValidateIf((o) => o.channel === 'mail')
  @IsEmail()
  email?: string;
}
