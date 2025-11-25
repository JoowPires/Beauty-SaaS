// api/src/auth/auth.service.ts
import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService
  ) {}

  // LOGIN (Atualizado para validar senha)
  async login(email: string, pass: string) {
    const user = await this.prisma.professional.findUnique({ where: { email } });
    if (!user) throw new UnauthorizedException('Email ou senha inválidos');

    const isMatch = await bcrypt.compare(pass, user.password);
    if (!isMatch) throw new UnauthorizedException('Email ou senha inválidos');

    const payload = { sub: user.id, name: user.name, salonId: user.salonId };
    return {
      access_token: await this.jwtService.signAsync(payload),
      user: { id: user.id, name: user.name }
    };
  }

  // --- NOVO: REGISTRO ---
  async register(data: any) {
    const exists = await this.prisma.professional.findUnique({ where: { email: data.email } });
    if (exists) throw new BadRequestException('Email já em uso');

    const hashedPassword = await bcrypt.hash(data.password, 10);

    return this.prisma.$transaction(async (tx) => {
      // 1. Cria o Salão
      const salon = await tx.salon.create({
        data: {
          name: data.salonName,
          slug: data.salonName.toLowerCase().replace(/\s+/g, '-'),
        }
      });

      // 2. Cria o Profissional (Dono)
      const professional = await tx.professional.create({
        data: {
          name: data.name,
          email: data.email,
          password: hashedPassword,
          salonId: salon.id
        }
      });

      // 3. NOVO: Cria um Serviço Padrão para começar
      await tx.service.create({
        data: {
          name: 'Corte de Cabelo (Exemplo)',
          price: 50,
          durationMin: 60,
          salonId: salon.id
        }
      });

      // 4. NOVO: Cria um Cliente Padrão para testar
      await tx.customer.create({
        data: {
          name: 'Cliente Exemplo',
          phone: '11999999999',
          salonId: salon.id
        }
      });

      return professional;
    });
  }
}