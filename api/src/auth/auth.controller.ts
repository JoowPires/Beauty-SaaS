import { Body, Controller, Post, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('login')
  signIn(@Body() signInDto: Record<string, any>) {
    return this.authService.login(signInDto.email, signInDto.password); // Mudamos para email
  }

  // NOVA ROTA
  @Post('register')
  register(@Body() registerDto: Record<string, any>) {
    return this.authService.register(registerDto);
  }
}