import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard'; // adapt
import { RolesGuard } from '../auth/roles.guard';       // adapt
import { Roles } from '../auth/roles.decorator';        // adapt
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Controller('bookings')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BookingsController {
  constructor(private service: BookingsService) {}

  @Post()
  create(@Req() req, @Body() dto: CreateBookingDto) {
    return this.service.create(req.user.id, dto);
  }

  @Get()
  @Roles('LIBRARIAN')
  findAll() {
    return this.service.findAll();
  }
}
