import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NotificationsService {
    constructor(private prisma: PrismaService) { }

    async create(userId: number, title: string, message: string, type: string, relatedId?: number) {
        return this.prisma.notification.create({
            data: {
                userId,
                title,
                message,
                type,
                relatedId,
            },
        });
    }

    async findAll(userId: number) {
        return this.prisma.notification.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
    }

    async markAsRead(id: number) {
        return this.prisma.notification.update({
            where: { id },
            data: { isRead: true },
        });
    }
}
