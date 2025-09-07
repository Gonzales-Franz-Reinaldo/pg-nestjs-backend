import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateBloquesDto } from './dto/create-bloques.dto';
import { UpdateBloquesDto } from './dto/update-bloques.dto';
import { Bloques } from './entities/bloques.entity';

@Injectable()
export class BloquesService {
  constructor(
    @InjectRepository(Bloques)
    private readonly bloquesRepository: Repository<Bloques>,
  ) {}

  async create(createDto: CreateBloquesDto): Promise<Bloques> {
    const entity = this.bloquesRepository.create(createDto);
    return await this.bloquesRepository.save(entity);
  }

  async findAll(): Promise<Bloques[]> {
    return await this.bloquesRepository.find();
  }

  async findOne(id_bloque: number): Promise<Bloques> {
    const entity = await this.bloquesRepository.findOne({
      where: { id_bloque } as any,
    });

    if (!entity) {
      throw new NotFoundException(`Bloques with id_bloque ${id_bloque} not found`);
    }

    return entity;
  }

  async update(id_bloque: number, updateDto: UpdateBloquesDto): Promise<Bloques> {
    const entity = await this.findOne(id_bloque);
    Object.assign(entity, updateDto);
    return await this.bloquesRepository.save(entity);
  }

  async remove(id_bloque: number): Promise<void> {
    const entity = await this.findOne(id_bloque);
    await this.bloquesRepository.remove(entity);
  }
}