import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class ServicesService {
  constructor(private prisma: PrismaService) {}

  // O ERRO costuma ser esquecer de receber o salonId aqui
  findAll(salonId: string) { 
    return this.prisma.service.findMany({
      where: { 
        salonId: salonId // <--- SE ESSA LINHA NÃO ESTIVER AQUI, VAZA TUDO!
      }
    });
  }
}