import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PersonasFacultadesAdministradoresController } from './personas_facultades_administradores.controller';
import { PersonasFacultadesAdministradoresService } from './personas_facultades_administradores.service';
import { PersonasFacultadesAdministradores } from './entities/personas_facultades_administradores.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PersonasFacultadesAdministradores])],
  controllers: [PersonasFacultadesAdministradoresController],
  providers: [PersonasFacultadesAdministradoresService],
  exports: [PersonasFacultadesAdministradoresService],
})
export class PersonasFacultadesAdministradoresModule {}