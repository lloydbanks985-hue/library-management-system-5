import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { BookingStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service'; // adapt
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBookingDto) {
    const { spaceId, startTime, endTime } = dto;
    if (startTime >= endTime) {
      throw new BadRequestException('endTime must be after startTime');
    }

    // Overlap: existing.start < new.end AND existing.end > new.start
    const conflict = await this.prisma.booking.findFirst({
      where: {
        spaceId,
        status: BookingStatus.CONFIRMED,
        startTime: { lt: endTime },
        endTime: { gt: startTime },
      },
    });
    if (conflict) {
      throw new ConflictException('Space is already booked for that time slot');
    }

    return this.prisma.booking.create({
      data: { userId, spaceId, startTime, endTime },
    });
  }

  findAll() {
    return this.prisma.booking.findMany({
      include: { space: true, user: { select: { id: true, email: true } } },
      orderBy: { startTime: 'asc' },
    });
  }
}
