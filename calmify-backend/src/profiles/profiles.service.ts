import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Profile } from './entities/profile.entity';
import { User } from '../users/entities/user.entity';

@Injectable()
export class ProfilesService {
  constructor(
    @InjectRepository(Profile)
    private profileRepository: Repository<Profile>,
  ) {}

  // 🧩 Tạo mới hồ sơ cho user
  async createProfile(user: User, data: Partial<Profile>): Promise<Profile> {
    const profile = this.profileRepository.create({ ...data, user });
    return await this.profileRepository.save(profile);
  }

  // 🔍 Lấy hồ sơ theo user ID
  async getProfileByUser(userId: number): Promise<Profile | null> {
    return this.profileRepository.findOne({
      where: { user: { id: userId } },
      relations: ['user'],
    });
  }

  // ✏️ Cập nhật hồ sơ
  async updateProfile(
    userId: number,
    data: Partial<Profile>,
  ): Promise<Profile> {
    const profile = await this.getProfileByUser(userId);
    if (!profile) throw new Error('Profile not found');
    Object.assign(profile, data);
    return this.profileRepository.save(profile);
  }

  // ❌ Xoá hồ sơ (nếu cần)
  async deleteProfile(userId: number): Promise<void> {
    await this.profileRepository.delete({ user: { id: userId } });
  }

  // 📜 Lấy tất cả hồ sơ (chỉ admin mới dùng)
  async findAll(): Promise<Profile[]> {
    return this.profileRepository.find({ relations: ['user'] });
  }
}
