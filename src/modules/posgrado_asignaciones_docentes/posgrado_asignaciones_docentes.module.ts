import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PosgradoAsignacionesDocentesController } from './posgrado_asignaciones_docentes.controller';
import { PosgradoAsignacionesDocentesService } from './posgrado_asignaciones_docentes.service';
import { PosgradoAsignacionesDocentes } from './entities/posgrado_asignaciones_docentes.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PosgradoAsignacionesDocentes])],
  controllers: [PosgradoAsignacionesDocentesController],
  providers: [PosgradoAsignacionesDocentesService],
  exports: [PosgradoAsignacionesDocentesService],
})
export class PosgradoAsignacionesDocentesModule {}