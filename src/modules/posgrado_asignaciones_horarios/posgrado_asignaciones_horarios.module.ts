import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PosgradoAsignacionesHorariosController } from './posgrado_asignaciones_horarios.controller';
import { PosgradoAsignacionesHorariosService } from './posgrado_asignaciones_horarios.service';
import { PosgradoAsignacionesHorarios } from './entities/posgrado_asignaciones_horarios.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PosgradoAsignacionesHorarios])],
  controllers: [PosgradoAsignacionesHorariosController],
  providers: [PosgradoAsignacionesHorariosService],
  exports: [PosgradoAsignacionesHorariosService],
})
export class PosgradoAsignacionesHorariosModule {}