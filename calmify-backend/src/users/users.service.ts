import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}

  async create(dto: {
    email: string;
    password: string;
    age?: number;
    gender?: string;
    job?: string;
    ban_hoc?: string;
  }) {
    const existed = await this.repo.findOne({ where: { email: dto.email } });
    if (existed) throw new ConflictException('Email already exists');

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = this.repo.create({ ...dto, password: passwordHash });
    await this.repo.save(user);

    return { message: 'Đăng ký thành công!', user_id: user.id };
  }

  async findByEmail(email: string) {
    return this.repo.findOne({ where: { email } });
  }

  findAll() {
    return this.repo.find();
  }
}
