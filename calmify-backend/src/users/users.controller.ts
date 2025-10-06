import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // ❗ Đăng ký KHÔNG cần guard
  @Post('register')
  async register(
    @Body()
    dto: {
      email: string;
      password: string;
      age?: number;
      gender?: string;
      job?: string;
      ban_hoc?: string; // đúng theo FE đang gửi
    },
  ) {
    return this.usersService.create(dto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getAll() {
    return this.usersService.findAll();
  }
}
