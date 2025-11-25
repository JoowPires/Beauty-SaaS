import { Module } from '@nestjs/common';
import { CustomersService } from './customers.service';
import { CustomersController } from './customers.controller';
import { PrismaService } from '../prisma.service'; // <--- 1. Importe

@Module({
  controllers: [CustomersController],
  providers: [
    CustomersService, 
    PrismaService // <--- 2. Adicione aqui!
  ],
})
export class CustomersModule {}