import { Module, OnModuleInit, Logger } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ProfilesModule } from './profiles/profiles.module';
import { RolesModule } from './roles/roles.module';
import { DataSource } from 'typeorm';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '060504',
      database: 'calmify',
      // Chọn 1 trong 2:
      autoLoadEntities: true, // ✅ tiện khi tách module
      // entities: [User, Profile, Role], // ❌ bỏ nếu dùng autoLoadEntities

      synchronize: true, // chỉ bật khi DEV
      // dropSchema: true, // chỉ bật 1 LẦN nếu muốn reset sạch schema DEV
      logger: 'advanced-console',
      logging: ['error', 'warn', 'schema'], // thêm 'query' nếu muốn xem SQL
    }),

    UsersModule,
    AuthModule,
    ProfilesModule,
    RolesModule,
  ],
})
export class AppModule implements OnModuleInit {
  private readonly logger = new Logger(AppModule.name);
  constructor(private readonly dataSource: DataSource) {}

  async onModuleInit() {
    await this.dataSource.query('SELECT 1'); // ping DB
    this.logger.log('✅ Database connected & ping OK');
  }
}
