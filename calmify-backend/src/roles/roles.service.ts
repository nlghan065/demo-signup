import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from './entities/role.entity';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private roleRepository: Repository<Role>,
  ) {}

  findAll() {
    return this.roleRepository.find();
  }

  findOneByName(name: string) {
    return this.roleRepository.findOne({ where: { role_name: name } });
  }

  async createDefaultRoles() {
    const existing = await this.roleRepository.count();
    if (existing === 0) {
      await this.roleRepository.save([
        { role_name: 'user' },
        { role_name: 'admin' },
      ]);
    }
  }
}
