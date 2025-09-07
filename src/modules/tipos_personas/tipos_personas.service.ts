import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTiposPersonasDto } from './dto/create-tipos_personas.dto';
import { UpdateTiposPersonasDto } from './dto/update-tipos_personas.dto';
import { TiposPersonas } from './entities/tipos_personas.entity';

@Injectable()
export class TiposPersonasService {
  constructor(
    @InjectRepository(TiposPersonas)
    private readonly tiposPersonasRepository: Repository<TiposPersonas>,
  ) {}

  async create(createDto: CreateTiposPersonasDto): Promise<TiposPersonas> {
    const entity = this.tiposPersonasRepository.create(createDto);
    return await this.tiposPersonasRepository.save(entity);
  }

  async findAll(): Promise<TiposPersonas[]> {
    return await this.tiposPersonasRepository.find();
  }

  async findOne(id_tipo_persona: number): Promise<TiposPersonas> {
    const entity = await this.tiposPersonasRepository.findOne({
      where: { id_tipo_persona } as any,
    });

    if (!entity) {
      throw new NotFoundException(`TiposPersonas with id_tipo_persona ${id_tipo_persona} not found`);
    }

    return entity;
  }

  async update(id_tipo_persona: number, updateDto: UpdateTiposPersonasDto): Promise<TiposPersonas> {
    const entity = await this.findOne(id_tipo_persona);
    Object.assign(entity, updateDto);
    return await this.tiposPersonasRepository.save(entity);
  }

  async remove(id_tipo_persona: number): Promise<void> {
    const entity = await this.findOne(id_tipo_persona);
    await this.tiposPersonasRepository.remove(entity);
  }
}