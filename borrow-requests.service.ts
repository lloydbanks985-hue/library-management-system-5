import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service'; // adapt
import { calculateFine } from './fine-calculator';

const FINE_RATE_PER_DAY = 5;
const LOAN_DAYS = 14;

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, bookId: number) {
    // adapt: model/field names to your reading list (drop if you have none)
    const inList = await this.prisma.readingListItem.findFirst({
      where: { userId, bookId },
    });
    if (!inList) throw new BadRequestException('Book is not in your reading list');

    return this.prisma.borrowRequest.create({ data: { userId, bookId } });
  }

  findAll(status?: BorrowStatus) {
    return this.prisma.borrowRequest.findMany({
      where: status ? { status } : undefined,
      include: { user: { select: { id: true, email: true } }, book: true },
      orderBy: { requestedAt: 'desc' },
    });
  }

  async updateStatus(id: number, status: BorrowStatus) {
    const request = await this.prisma.borrowRequest.findUnique({ where: { id } });
    if (!request) throw new NotFoundException('Borrow request not found');

    const data: Record<string, unknown> = { status };
    const now = new Date();

    if (status === BorrowStatus.APPROVED) {
      data.dueDate = new Date(now.getTime() + LOAN_DAYS * 86_400_000);
    }
    if (status === BorrowStatus.RETURNED) {
      if (!request.dueDate) {
        throw new BadRequestException('Request was never approved');
      }
      data.returnedAt = now;
      data.fineAmount = calculateFine(request.dueDate, now, FINE_RATE_PER_DAY);
    }

    return this.prisma.borrowRequest.update({ where: { id }, data });
  }
}
