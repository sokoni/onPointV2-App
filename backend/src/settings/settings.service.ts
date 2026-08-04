import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SettingsService {
    constructor(private prisma: PrismaService) { }

    async findOne(userId: number) {
        let settings = await this.prisma.userSettings.findUnique({
            where: { userId },
        });

        if (!settings) {
            settings = await this.prisma.userSettings.create({
                data: { userId },
            });
        }
        return settings;
    }

    async update(userId: number, updateSettingsDto: any) {
        // Ensure settings exist
        await this.findOne(userId);

        return this.prisma.userSettings.update({
            where: { userId },
            data: updateSettingsDto,
        });
    }

    async updateUserProfile(userId: number, data: { firstName?: string; lastName?: string; phoneNumber?: string }) {
        return this.prisma.user.update({
            where: { id: userId },
            data,
        });
    }
}
