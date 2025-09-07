import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PersonasAlumnosPosgradosController } from './personas_alumnos_posgrados.controller';
import { PersonasAlumnosPosgradosService } from './personas_alumnos_posgrados.service';
import { PersonasAlumnosPosgrados } from './entities/personas_alumnos_posgrados.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PersonasAlumnosPosgrados])],
  controllers: [PersonasAlumnosPosgradosController],
  providers: [PersonasAlumnosPosgradosService],
  exports: [PersonasAlumnosPosgradosService],
})
export class PersonasAlumnosPosgradosModule {}