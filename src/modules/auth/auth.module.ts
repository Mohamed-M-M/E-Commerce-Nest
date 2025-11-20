import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { ModelsModule } from 'src/common/modules/models_module';
import { CustomerRepository } from 'src/models';
import { AuthFactoryService } from './factory/auth.factory';
import { JwtModule, JwtService } from '@nestjs/jwt';

@Module({
  imports: [
    ModelsModule,
    JwtModule.register({
      global: true,
      secret: process.env.TOKEN_KEY,
      signOptions: { expiresIn: '10d' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, AuthFactoryService],
})
export class AuthModule {}
