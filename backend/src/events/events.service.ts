import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class EventsService {
  constructor(private prisma: PrismaService) { }

  async create(data: Prisma.EventCreateInput) {
    return this.prisma.event.create({
      data,
    });
  }

  async findAll() {
    return this.prisma.event.findMany({
      include: { organizer: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    return this.prisma.event.findUnique({
      where: { id },
      include: { organizer: true, bookings: true }
    })
  }
}
