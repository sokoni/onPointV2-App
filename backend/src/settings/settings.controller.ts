import { Controller, Get, Patch, Body, UseGuards, Request } from '@nestjs/common';
import { SettingsService } from './settings.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('settings')
@UseGuards(JwtAuthGuard)
export class SettingsController {
    constructor(private readonly settingsService: SettingsService) { }

    @Get()
    async findSettings(@Request() req) {
        return this.settingsService.findOne(req.user.userId);
    }

    @Patch()
    async updateSettings(@Request() req, @Body() body: any) {
        return this.settingsService.update(req.user.userId, body);
    }

    @Patch('profile')
    async updateProfile(@Request() req, @Body() body: any) {
        return this.settingsService.updateUserProfile(req.user.userId, body);
    }
}
