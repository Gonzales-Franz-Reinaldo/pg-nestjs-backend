import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePersonasAlumnosDto } from './dto/create-personas_alumnos.dto';
import { UpdatePersonasAlumnosDto } from './dto/update-personas_alumnos.dto';
import { PersonasAlumnos } from './entities/personas_alumnos.entity';

@Injectable()
export class PersonasAlumnosService {
  constructor(
    @InjectRepository(PersonasAlumnos)
    private readonly personasAlumnosRepository: Repository<PersonasAlumnos>,
  ) {}

  async create(createDto: CreatePersonasAlumnosDto): Promise<PersonasAlumnos> {
    const entity = this.personasAlumnosRepository.create(createDto);
    return await this.personasAlumnosRepository.save(entity);
  }

  async findAll(): Promise<PersonasAlumnos[]> {
    return await this.personasAlumnosRepository.find();
  }

  async findOne(id_persona_alumno: number): Promise<PersonasAlumnos> {
    const entity = await this.personasAlumnosRepository.findOne({
      where: { id_persona_alumno } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PersonasAlumnos with id_persona_alumno ${id_persona_alumno} not found`);
    }

    return entity;
  }

  async update(id_persona_alumno: number, updateDto: UpdatePersonasAlumnosDto): Promise<PersonasAlumnos> {
    const entity = await this.findOne(id_persona_alumno);
    Object.assign(entity, updateDto);
    return await this.personasAlumnosRepository.save(entity);
  }

  async remove(id_persona_alumno: number): Promise<void> {
    const entity = await this.findOne(id_persona_alumno);
    await this.personasAlumnosRepository.remove(entity);
  }
}