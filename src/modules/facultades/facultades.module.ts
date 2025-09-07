import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FacultadesController } from './facultades.controller';
import { FacultadesService } from './facultades.service';
import { Facultades } from './entities/facultades.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Facultades])],
  controllers: [FacultadesController],
  providers: [FacultadesService],
  exports: [FacultadesService],
})
export class FacultadesModule {}