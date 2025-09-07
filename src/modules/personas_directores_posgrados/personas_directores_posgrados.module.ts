import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PersonasDirectoresPosgradosController } from './personas_directores_posgrados.controller';
import { PersonasDirectoresPosgradosService } from './personas_directores_posgrados.service';
import { PersonasDirectoresPosgrados } from './entities/personas_directores_posgrados.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PersonasDirectoresPosgrados])],
  controllers: [PersonasDirectoresPosgradosController],
  providers: [PersonasDirectoresPosgradosService],
  exports: [PersonasDirectoresPosgradosService],
})
export class PersonasDirectoresPosgradosModule {}