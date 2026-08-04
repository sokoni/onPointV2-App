import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class BookingsService {
  constructor(
    private prisma: PrismaService,
    private notificationsService: NotificationsService,
  ) { }

  async create(data: Prisma.BookingCreateInput) {
    const booking = await this.prisma.booking.create({
      data,
    });

    // Notify staff member
    if (booking.staff) { // Check if staff is connected/defined
      // We need to resolve the staff Id from the relation input if possible or fetch it.
      // Prisma.BookingCreateInput usually structure is { staff: { connect: { id: 1 } } } or similar
      // For simplicity, assuming the caller passes user ID or we can extract it. 
      // Better implementation:
      const staffId = data.staff?.connect?.id;
      if (staffId) {
        await this.notificationsService.create(
          staffId,
          'New Assignment',
          `You have been assigned to an event.`,
          'ASSIGNMENT',
          booking.id,
        );
      }
    }

    return booking;
  }

  async findAll() {
    return this.prisma.booking.findMany();
  }

  // Additional methods as needed
}
