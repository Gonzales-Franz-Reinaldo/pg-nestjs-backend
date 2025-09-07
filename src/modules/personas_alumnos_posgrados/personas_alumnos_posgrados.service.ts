import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePersonasAlumnosPosgradosDto } from './dto/create-personas_alumnos_posgrados.dto';
import { UpdatePersonasAlumnosPosgradosDto } from './dto/update-personas_alumnos_posgrados.dto';
import { PersonasAlumnosPosgrados } from './entities/personas_alumnos_posgrados.entity';

@Injectable()
export class PersonasAlumnosPosgradosService {
  constructor(
    @InjectRepository(PersonasAlumnosPosgrados)
    private readonly personasAlumnosPosgradosRepository: Repository<PersonasAlumnosPosgrados>,
  ) {}

  async create(createDto: CreatePersonasAlumnosPosgradosDto): Promise<PersonasAlumnosPosgrados> {
    const entity = this.personasAlumnosPosgradosRepository.create(createDto);
    return await this.personasAlumnosPosgradosRepository.save(entity);
  }

  async findAll(): Promise<PersonasAlumnosPosgrados[]> {
    return await this.personasAlumnosPosgradosRepository.find();
  }

  async findOne(id_persona_alumno_posgrado: number): Promise<PersonasAlumnosPosgrados> {
    const entity = await this.personasAlumnosPosgradosRepository.findOne({
      where: { id_persona_alumno_posgrado } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PersonasAlumnosPosgrados with id_persona_alumno_posgrado ${id_persona_alumno_posgrado} not found`);
    }

    return entity;
  }

  async update(id_persona_alumno_posgrado: number, updateDto: UpdatePersonasAlumnosPosgradosDto): Promise<PersonasAlumnosPosgrados> {
    const entity = await this.findOne(id_persona_alumno_posgrado);
    Object.assign(entity, updateDto);
    return await this.personasAlumnosPosgradosRepository.save(entity);
  }

  async remove(id_persona_alumno_posgrado: number): Promise<void> {
    const entity = await this.findOne(id_persona_alumno_posgrado);
    await this.personasAlumnosPosgradosRepository.remove(entity);
  }
}