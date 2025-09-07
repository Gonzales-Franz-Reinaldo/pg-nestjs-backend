import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PisosBloquesController } from './pisos_bloques.controller';
import { PisosBloquesService } from './pisos_bloques.service';
import { PisosBloques } from './entities/pisos_bloques.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PisosBloques])],
  controllers: [PisosBloquesController],
  providers: [PisosBloquesService],
  exports: [PisosBloquesService],
})
export class PisosBloquesModule {}