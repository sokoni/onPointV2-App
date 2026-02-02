import { Controller, Post, Body, UseGuards, Request, Get } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Prisma } from '@prisma/client';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('login')
  async login(@Body() req: any) {
    // Ideally use a DTO here
    const user = await this.authService.validateUser(req.email, req.password);
    if (!user) {
      throw new Error("Invalid credentials"); // Improve error handling
    }
    return this.authService.login(user);
  }

  @Post('register')
  async register(@Body() createUserDto: Prisma.UserCreateInput) {
    return this.authService.register(createUserDto);
  }
}
