import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PosgradoMateriasController } from './posgrado_materias.controller';
import { PosgradoMateriasService } from './posgrado_materias.service';
import { PosgradoMaterias } from './entities/posgrado_materias.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PosgradoMaterias])],
  controllers: [PosgradoMateriasController],
  providers: [PosgradoMateriasService],
  exports: [PosgradoMateriasService],
})
export class PosgradoMateriasModule {}