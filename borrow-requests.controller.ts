import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { JwtAuthGuard } from '../auth/jwt-auth.guard'; // adapt
import { RolesGuard } from '../auth/roles.guard';       // adapt
import { Roles } from '../auth/roles.decorator';        // adapt
import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';

@Controller('borrow-requests')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BorrowRequestsController {
  constructor(private service: BorrowRequestsService) {}

  @Post()
  create(@Req() req, @Body() dto: CreateBorrowRequestDto) {
    return this.service.create(req.user.id, dto.bookId);
  }

  @Get()
  @Roles('LIBRARIAN')
  findAll(@Query('status') status?: BorrowStatus) {
    return this.service.findAll(status);
  }

  @Patch(':id')
  @Roles('LIBRARIAN')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBorrowRequestDto) {
    return this.service.updateStatus(id, dto.status);
  }
}
