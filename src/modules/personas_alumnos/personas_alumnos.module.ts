import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PersonasAlumnosController } from './personas_alumnos.controller';
import { PersonasAlumnosService } from './personas_alumnos.service';
import { PersonasAlumnos } from './entities/personas_alumnos.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PersonasAlumnos])],
  controllers: [PersonasAlumnosController],
  providers: [PersonasAlumnosService],
  exports: [PersonasAlumnosService],
})
export class PersonasAlumnosModule {}