// api/src/appointments/appointments.module.ts
import { Module } from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { AppointmentsController } from './appointments.controller';
import { PrismaService } from '../prisma.service'; // <--- 1. Importe o arquivo

@Module({
  controllers: [AppointmentsController],
  providers: [
    AppointmentsService, 
    PrismaService // <--- 2. Adicione ele aqui na lista!
  ],
})
export class AppointmentsModule {}