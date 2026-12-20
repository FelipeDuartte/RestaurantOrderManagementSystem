import { Controller, Get } from '@nestjs/common';
import { MesasService } from './mesas.service';
@Controller('mesas')
export class MesasController {
    constructor(private mesasService: MesasService) {}
    @Get()
    findAll(){
        return this.mesasService.findAll();
    }
}
