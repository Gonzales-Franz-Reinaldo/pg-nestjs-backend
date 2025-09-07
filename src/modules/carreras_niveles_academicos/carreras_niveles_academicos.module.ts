import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarrerasNivelesAcademicosController } from './carreras_niveles_academicos.controller';
import { CarrerasNivelesAcademicosService } from './carreras_niveles_academicos.service';
import { CarrerasNivelesAcademicos } from './entities/carreras_niveles_academicos.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CarrerasNivelesAcademicos])],
  controllers: [CarrerasNivelesAcademicosController],
  providers: [CarrerasNivelesAcademicosService],
  exports: [CarrerasNivelesAcademicosService],
})
export class CarrerasNivelesAcademicosModule {}