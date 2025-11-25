import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class CustomersService {
  constructor(private prisma: PrismaService) {}

  findAll(salonId: string) {
    return this.prisma.customer.findMany({
      where: { salonId } // O FILTRO MÁGICO
    });
  }
}