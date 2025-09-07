import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PosgradoCalificacionesController } from './posgrado_calificaciones.controller';
import { PosgradoCalificacionesService } from './posgrado_calificaciones.service';
import { PosgradoCalificaciones } from './entities/posgrado_calificaciones.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PosgradoCalificaciones])],
  controllers: [PosgradoCalificacionesController],
  providers: [PosgradoCalificacionesService],
  exports: [PosgradoCalificacionesService],
})
export class PosgradoCalificacionesModule {}