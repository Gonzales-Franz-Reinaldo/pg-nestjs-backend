import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePersonasDirectoresCarrerasDto } from './dto/create-personas_directores_carreras.dto';
import { UpdatePersonasDirectoresCarrerasDto } from './dto/update-personas_directores_carreras.dto';
import { PersonasDirectoresCarreras } from './entities/personas_directores_carreras.entity';

@Injectable()
export class PersonasDirectoresCarrerasService {
  constructor(
    @InjectRepository(PersonasDirectoresCarreras)
    private readonly personasDirectoresCarrerasRepository: Repository<PersonasDirectoresCarreras>,
  ) {}

  async create(createDto: CreatePersonasDirectoresCarrerasDto): Promise<PersonasDirectoresCarreras> {
    const entity = this.personasDirectoresCarrerasRepository.create(createDto);
    return await this.personasDirectoresCarrerasRepository.save(entity);
  }

  async findAll(): Promise<PersonasDirectoresCarreras[]> {
    return await this.personasDirectoresCarrerasRepository.find();
  }

  async findOne(id_persona_director_carrera: number): Promise<PersonasDirectoresCarreras> {
    const entity = await this.personasDirectoresCarrerasRepository.findOne({
      where: { id_persona_director_carrera } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PersonasDirectoresCarreras with id_persona_director_carrera ${id_persona_director_carrera} not found`);
    }

    return entity;
  }

  async update(id_persona_director_carrera: number, updateDto: UpdatePersonasDirectoresCarrerasDto): Promise<PersonasDirectoresCarreras> {
    const entity = await this.findOne(id_persona_director_carrera);
    Object.assign(entity, updateDto);
    return await this.personasDirectoresCarrerasRepository.save(entity);
  }

  async remove(id_persona_director_carrera: number): Promise<void> {
    const entity = await this.findOne(id_persona_director_carrera);
    await this.personasDirectoresCarrerasRepository.remove(entity);
  }
}