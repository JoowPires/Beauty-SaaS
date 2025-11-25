import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { ServicesService } from './services.service';
import { AuthGuard } from '@nestjs/passport';
import { CurrentUser } from '../auth/current-user.decorator';

@UseGuards(AuthGuard('jwt')) // Protege a rota
@Controller('services')
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Get()
  findAll(@CurrentUser() user: any) {
    // Se estiver só "return this.servicesService.findAll()", VAZA!
    return this.servicesService.findAll(user.salonId); 
  }
}