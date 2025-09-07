import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TiposEvaluacionesNotasController } from './tipos_evaluaciones_notas.controller';
import { TiposEvaluacionesNotasService } from './tipos_evaluaciones_notas.service';
import { TiposEvaluacionesNotas } from './entities/tipos_evaluaciones_notas.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TiposEvaluacionesNotas])],
  controllers: [TiposEvaluacionesNotasController],
  providers: [TiposEvaluacionesNotasService],
  exports: [TiposEvaluacionesNotasService],
})
export class TiposEvaluacionesNotasModule {}