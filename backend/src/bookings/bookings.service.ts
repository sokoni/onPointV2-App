import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) { }

  async create(data: Prisma.BookingCreateInput) {
    return this.prisma.booking.create({
      data,
    });
  }

  async findAll() {
    return this.prisma.booking.findMany();
  }

  // Additional methods as needed
}
