import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module'; // adapt
import { BookingsController } from './bookings.controller';
import { BookingsService } from './bookings.service';

@Module({
  imports: [PrismaModule],
  controllers: [BookingsController],
  providers: [BookingsService],
})
export class BookingsModule {}
