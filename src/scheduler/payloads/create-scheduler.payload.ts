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
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateSchedulerPayload {
  @ApiProperty({
    enum: Channel,
    example: Channel.DATABASE,
    required: true,
  })
  @IsNotEmpty()
  @IsEnum(Channel)
  channel!: Channel;

  @ApiProperty({
    type: 'string',
    example: 'Hey there from LSU',
    maxLength: 256,
    required: true,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(256)
  message!: string;

  @ApiPropertyOptional({
    example: '2020-02-29',
    required: false,
  })
  @IsOptional()
  @IsISO8601()
  time?: string;

  @ApiPropertyOptional({
    type: 'string',
    example: 'youremail@example.com',
    required: false,
  })
  @IsNotEmpty()
  @ValidateIf((o) => o.channel === 'mail')
  @IsEmail()
  email?: string;
}
