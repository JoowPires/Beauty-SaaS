// Adicione no Controller existente
@Post('register')
register(@Body() body: any) {
  return this.authService.register(body);
}