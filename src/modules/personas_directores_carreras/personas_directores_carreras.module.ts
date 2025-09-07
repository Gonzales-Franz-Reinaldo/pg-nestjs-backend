import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PersonasDirectoresCarrerasController } from './personas_directores_carreras.controller';
import { PersonasDirectoresCarrerasService } from './personas_directores_carreras.service';
import { PersonasDirectoresCarreras } from './entities/personas_directores_carreras.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PersonasDirectoresCarreras])],
  controllers: [PersonasDirectoresCarrerasController],
  providers: [PersonasDirectoresCarrerasService],
  exports: [PersonasDirectoresCarrerasService],
})
export class PersonasDirectoresCarrerasModule {}