// api/src/appointments/appointments.service.ts
import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { PrismaService } from '../prisma.service';

@Injectable()
export class AppointmentsService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateAppointmentDto, salonId: string) {
    // ... (Sua lógica de criação/conflito continua igual aqui) ...
    // Para simplificar o código aqui, vou focar no findAll, mas mantenha seu create!
    // Se quiser o create completo de volta, me avise.
    
    // Mantenha seu código de 'create' aqui...
    const { professionalId, serviceId, customerId, startTime } = data;
    const service = await this.prisma.service.findUnique({ where: { id: serviceId } });
    if (!service) throw new BadRequestException('Serviço não encontrado');
    const startDate = new Date(startTime);
    const endDate = new Date(startDate.getTime() + service.durationMin * 60000);
    const conflito = await this.prisma.appointment.findFirst({
      where: {
        professionalId: professionalId,
        AND: [ { startTime: { lt: endDate } }, { endTime: { gt: startDate } } ],
      },
    });
    if (conflito) throw new BadRequestException('Horário Ocupado');
    return this.prisma.appointment.create({
      data: { startTime: startDate, endTime: endDate, professionalId, serviceId, customerId },
    });
  }

  // --- AQUI ESTAVA O VAZAMENTO ---
  findAll(salonId: string) {
    return this.prisma.appointment.findMany({
      where: {
        // "Traga agendamentos ONDE o profissional pertence ao meu SALÃO"
        professional: {
          salonId: salonId 
        }
      },
      include: { customer: true, professional: true, service: true }
    });
  }
  // -------------------------------

  findOne(id: string) { return this.prisma.appointment.findUnique({ where: { id } }); }
  update(id: string, body: any) { return this.prisma.appointment.update({ where: { id }, data: body }); }
  remove(id: string) { return this.prisma.appointment.delete({ where: { id } }); }
}