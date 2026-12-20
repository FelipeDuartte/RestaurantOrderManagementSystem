import { Module } from '@nestjs/common';
import { MesasController } from './mesas.controller.js';
import { MesasService } from './mesas.service.js';
import { PrismaService } from '../prisma.service.js';
@Module({
  controllers: [MesasController],
  providers: [MesasService, PrismaService]
})
export class MesasModule {}
