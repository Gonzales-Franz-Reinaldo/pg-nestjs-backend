import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FacultadesEdificiosController } from './facultades_edificios.controller';
import { FacultadesEdificiosService } from './facultades_edificios.service';
import { FacultadesEdificios } from './entities/facultades_edificios.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FacultadesEdificios])],
  controllers: [FacultadesEdificiosController],
  providers: [FacultadesEdificiosService],
  exports: [FacultadesEdificiosService],
})
export class FacultadesEdificiosModule {}