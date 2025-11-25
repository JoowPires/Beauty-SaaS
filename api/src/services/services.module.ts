import { Module } from '@nestjs/common';
import { ServicesService } from './services.service';
import { ServicesController } from './services.controller';
import { PrismaService } from '../prisma.service'; // <--- 1. Importe

@Module({
  controllers: [ServicesController],
  providers: [
    ServicesService, 
    PrismaService // <--- 2. Adicione aqui!
  ],
})
export class ServicesModule {}