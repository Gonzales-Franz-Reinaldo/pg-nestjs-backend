import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePersonasDirectoresPosgradosDto } from './dto/create-personas_directores_posgrados.dto';
import { UpdatePersonasDirectoresPosgradosDto } from './dto/update-personas_directores_posgrados.dto';
import { PersonasDirectoresPosgrados } from './entities/personas_directores_posgrados.entity';

@Injectable()
export class PersonasDirectoresPosgradosService {
  constructor(
    @InjectRepository(PersonasDirectoresPosgrados)
    private readonly personasDirectoresPosgradosRepository: Repository<PersonasDirectoresPosgrados>,
  ) {}

  async create(createDto: CreatePersonasDirectoresPosgradosDto): Promise<PersonasDirectoresPosgrados> {
    const entity = this.personasDirectoresPosgradosRepository.create(createDto);
    return await this.personasDirectoresPosgradosRepository.save(entity);
  }

  async findAll(): Promise<PersonasDirectoresPosgrados[]> {
    return await this.personasDirectoresPosgradosRepository.find();
  }

  async findOne(id_persona_director_posgrado: number): Promise<PersonasDirectoresPosgrados> {
    const entity = await this.personasDirectoresPosgradosRepository.findOne({
      where: { id_persona_director_posgrado } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PersonasDirectoresPosgrados with id_persona_director_posgrado ${id_persona_director_posgrado} not found`);
    }

    return entity;
  }

  async update(id_persona_director_posgrado: number, updateDto: UpdatePersonasDirectoresPosgradosDto): Promise<PersonasDirectoresPosgrados> {
    const entity = await this.findOne(id_persona_director_posgrado);
    Object.assign(entity, updateDto);
    return await this.personasDirectoresPosgradosRepository.save(entity);
  }

  async remove(id_persona_director_posgrado: number): Promise<void> {
    const entity = await this.findOne(id_persona_director_posgrado);
    await this.personasDirectoresPosgradosRepository.remove(entity);
  }
}