import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('profiles')
export class Profile {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'int' })
  age!: number;

  @Column({ type: 'varchar', length: 20 })
  gender!: string;

  @Column({ type: 'varchar', length: 100 })
  job!: string;

  @Column({ type: 'varchar', length: 100 })
  ban_hoc!: string;

  @Column({ type: 'varchar', length: 100 })
  nganh!: string;

  @ManyToOne(() => User, (user) => user.profiles, { onDelete: 'CASCADE' })
  user!: User;

  @CreateDateColumn()
  created_at!: Date;
}
