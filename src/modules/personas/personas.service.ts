import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePersonasDto } from './dto/create-personas.dto';
import { UpdatePersonasDto } from './dto/update-personas.dto';
import { Personas } from './entities/personas.entity';

@Injectable()
export class PersonasService {
  constructor(
    @InjectRepository(Personas)
    private readonly personasRepository: Repository<Personas>,
  ) {}

  async create(createDto: CreatePersonasDto): Promise<Personas> {
    const entity = this.personasRepository.create(createDto);
    return await this.personasRepository.save(entity);
  }

  async findAll(): Promise<Personas[]> {
    return await this.personasRepository.find();
  }

  async findOne(id_persona: number): Promise<Personas> {
    const entity = await this.personasRepository.findOne({
      where: { id_persona } as any,
    });

    if (!entity) {
      throw new NotFoundException(`Personas with id_persona ${id_persona} not found`);
    }

    return entity;
  }

  async update(id_persona: number, updateDto: UpdatePersonasDto): Promise<Personas> {
    const entity = await this.findOne(id_persona);
    Object.assign(entity, updateDto);
    return await this.personasRepository.save(entity);
  }

  async remove(id_persona: number): Promise<void> {
    const entity = await this.findOne(id_persona);
    await this.personasRepository.remove(entity);
  }
}