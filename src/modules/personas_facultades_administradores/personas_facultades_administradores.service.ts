import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePersonasFacultadesAdministradoresDto } from './dto/create-personas_facultades_administradores.dto';
import { UpdatePersonasFacultadesAdministradoresDto } from './dto/update-personas_facultades_administradores.dto';
import { PersonasFacultadesAdministradores } from './entities/personas_facultades_administradores.entity';

@Injectable()
export class PersonasFacultadesAdministradoresService {
  constructor(
    @InjectRepository(PersonasFacultadesAdministradores)
    private readonly personasFacultadesAdministradoresRepository: Repository<PersonasFacultadesAdministradores>,
  ) {}

  async create(createDto: CreatePersonasFacultadesAdministradoresDto): Promise<PersonasFacultadesAdministradores> {
    const entity = this.personasFacultadesAdministradoresRepository.create(createDto);
    return await this.personasFacultadesAdministradoresRepository.save(entity);
  }

  async findAll(): Promise<PersonasFacultadesAdministradores[]> {
    return await this.personasFacultadesAdministradoresRepository.find();
  }

  async findOne(id_persona_facultad_administrador: number): Promise<PersonasFacultadesAdministradores> {
    const entity = await this.personasFacultadesAdministradoresRepository.findOne({
      where: { id_persona_facultad_administrador } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PersonasFacultadesAdministradores with id_persona_facultad_administrador ${id_persona_facultad_administrador} not found`);
    }

    return entity;
  }

  async update(id_persona_facultad_administrador: number, updateDto: UpdatePersonasFacultadesAdministradoresDto): Promise<PersonasFacultadesAdministradores> {
    const entity = await this.findOne(id_persona_facultad_administrador);
    Object.assign(entity, updateDto);
    return await this.personasFacultadesAdministradoresRepository.save(entity);
  }

  async remove(id_persona_facultad_administrador: number): Promise<void> {
    const entity = await this.findOne(id_persona_facultad_administrador);
    await this.personasFacultadesAdministradoresRepository.remove(entity);
  }
}