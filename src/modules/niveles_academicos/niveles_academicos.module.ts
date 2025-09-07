import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NivelesAcademicosController } from './niveles_academicos.controller';
import { NivelesAcademicosService } from './niveles_academicos.service';
import { NivelesAcademicos } from './entities/niveles_academicos.entity';

@Module({
  imports: [TypeOrmModule.forFeature([NivelesAcademicos])],
  controllers: [NivelesAcademicosController],
  providers: [NivelesAcademicosService],
  exports: [NivelesAcademicosService],
})
export class NivelesAcademicosModule {}