import { Type } from 'class-transformer';
import { IsDate, IsInt } from 'class-validator';

export class CreateBookingDto {
  @IsInt()
  spaceId: number;

  @Type(() => Date)
  @IsDate()
  startTime: Date;

  @Type(() => Date)
  @IsDate()
  endTime: Date;
}
