// api/src/auth/auth.module.ts
import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { PrismaService } from '../prisma.service';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './jwt.strategy'; // <--- 1. Importe aqui

@Module({
  imports: [
    JwtModule.register({
      global: true,
      secret: 'SEGREDO_SUPER_SECRETO',
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService, 
    PrismaService, 
    JwtStrategy // <--- 2. Adicione na lista!
  ],
})
export class AuthModule {}