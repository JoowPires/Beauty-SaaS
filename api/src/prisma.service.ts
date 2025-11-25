import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit { // <--- Tem o 'export' aqui?
  async onModuleInit() {
    await this.$connect();
  }
}