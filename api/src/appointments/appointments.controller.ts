// api/src/appointments/appointments.controller.ts
import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { AuthGuard } from '@nestjs/passport';
import { CurrentUser } from '../auth/current-user.decorator';

@UseGuards(AuthGuard('jwt'))
@Controller('appointments')
export class AppointmentsController {
  constructor(private readonly appointmentsService: AppointmentsService) {}

  @Post()
  create(
    @Body() createAppointmentDto: CreateAppointmentDto,
    @CurrentUser() user: any // <--- Pega o usuário logado
  ) {
    // Passa o salonId para validar se o serviço/profissional é dele
    return this.appointmentsService.create(createAppointmentDto, user.salonId);
  }

  @Get()
  findAll(@CurrentUser() user: any) {
    // O SEGREDO ESTÁ AQUI: Passamos o ID do salão para o filtro
    return this.appointmentsService.findAll(user.salonId);
  }

  // ... (findOne, update, remove - deixe como estão)
  @Get(':id')
  findOne(@Param('id') id: string) { return this.appointmentsService.findOne(id); }
  @Patch(':id')
  update(@Param('id') id: string, @Body() body: any) { return this.appointmentsService.update(id, body); }
  @Delete(':id')
  remove(@Param('id') id: string) { return this.appointmentsService.remove(id); }
}