import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePersonasDecanosDto } from './dto/create-personas_decanos.dto';
import { UpdatePersonasDecanosDto } from './dto/update-personas_decanos.dto';
import { PersonasDecanos } from './entities/personas_decanos.entity';

@Injectable()
export class PersonasDecanosService {
  constructor(
    @InjectRepository(PersonasDecanos)
    private readonly personasDecanosRepository: Repository<PersonasDecanos>,
  ) {}

  async create(createDto: CreatePersonasDecanosDto): Promise<PersonasDecanos> {
    const entity = this.personasDecanosRepository.create(createDto);
    return await this.personasDecanosRepository.save(entity);
  }

  async findAll(): Promise<PersonasDecanos[]> {
    return await this.personasDecanosRepository.find();
  }

  async findOne(id_persona_decano: number): Promise<PersonasDecanos> {
    const entity = await this.personasDecanosRepository.findOne({
      where: { id_persona_decano } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PersonasDecanos with id_persona_decano ${id_persona_decano} not found`);
    }

    return entity;
  }

  async update(id_persona_decano: number, updateDto: UpdatePersonasDecanosDto): Promise<PersonasDecanos> {
    const entity = await this.findOne(id_persona_decano);
    Object.assign(entity, updateDto);
    return await this.personasDecanosRepository.save(entity);
  }

  async remove(id_persona_decano: number): Promise<void> {
    const entity = await this.findOne(id_persona_decano);
    await this.personasDecanosRepository.remove(entity);
  }
}