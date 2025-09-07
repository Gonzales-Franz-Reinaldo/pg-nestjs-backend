import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PosgradoTiposEvaluacionesNotasController } from './posgrado_tipos_evaluaciones_notas.controller';
import { PosgradoTiposEvaluacionesNotasService } from './posgrado_tipos_evaluaciones_notas.service';
import { PosgradoTiposEvaluacionesNotas } from './entities/posgrado_tipos_evaluaciones_notas.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PosgradoTiposEvaluacionesNotas])],
  controllers: [PosgradoTiposEvaluacionesNotasController],
  providers: [PosgradoTiposEvaluacionesNotasService],
  exports: [PosgradoTiposEvaluacionesNotasService],
})
export class PosgradoTiposEvaluacionesNotasModule {}