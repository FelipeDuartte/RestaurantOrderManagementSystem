import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
@Injectable()
export class MesasService {
    constructor(private prisma: PrismaService) {}

    findAll(){
        return this.prisma.db.orm.public.Mesa.all()
    }

}
