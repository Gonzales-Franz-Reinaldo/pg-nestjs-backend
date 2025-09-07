import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePersonasDocentesDto } from './dto/create-personas_docentes.dto';
import { UpdatePersonasDocentesDto } from './dto/update-personas_docentes.dto';
import { PersonasDocentes } from './entities/personas_docentes.entity';

@Injectable()
export class PersonasDocentesService {
  constructor(
    @InjectRepository(PersonasDocentes)
    private readonly personasDocentesRepository: Repository<PersonasDocentes>,
  ) {}

  async create(createDto: CreatePersonasDocentesDto): Promise<PersonasDocentes> {
    const entity = this.personasDocentesRepository.create(createDto);
    return await this.personasDocentesRepository.save(entity);
  }

  async findAll(): Promise<PersonasDocentes[]> {
    return await this.personasDocentesRepository.find();
  }

  async findOne(id_persona_docente: number): Promise<PersonasDocentes> {
    const entity = await this.personasDocentesRepository.findOne({
      where: { id_persona_docente } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PersonasDocentes with id_persona_docente ${id_persona_docente} not found`);
    }

    return entity;
  }

  async update(id_persona_docente: number, updateDto: UpdatePersonasDocentesDto): Promise<PersonasDocentes> {
    const entity = await this.findOne(id_persona_docente);
    Object.assign(entity, updateDto);
    return await this.personasDocentesRepository.save(entity);
  }

  async remove(id_persona_docente: number): Promise<void> {
    const entity = await this.findOne(id_persona_docente);
    await this.personasDocentesRepository.remove(entity);
  }
}