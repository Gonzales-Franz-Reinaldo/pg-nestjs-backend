import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePisosDto } from './dto/create-pisos.dto';
import { UpdatePisosDto } from './dto/update-pisos.dto';
import { Pisos } from './entities/pisos.entity';

@Injectable()
export class PisosService {
  constructor(
    @InjectRepository(Pisos)
    private readonly pisosRepository: Repository<Pisos>,
  ) {}

  async create(createDto: CreatePisosDto): Promise<Pisos> {
    const entity = this.pisosRepository.create(createDto);
    return await this.pisosRepository.save(entity);
  }

  async findAll(): Promise<Pisos[]> {
    return await this.pisosRepository.find();
  }

  async findOne(id_piso: number): Promise<Pisos> {
    const entity = await this.pisosRepository.findOne({
      where: { id_piso } as any,
    });

    if (!entity) {
      throw new NotFoundException(`Pisos with id_piso ${id_piso} not found`);
    }

    return entity;
  }

  async update(id_piso: number, updateDto: UpdatePisosDto): Promise<Pisos> {
    const entity = await this.findOne(id_piso);
    Object.assign(entity, updateDto);
    return await this.pisosRepository.save(entity);
  }

  async remove(id_piso: number): Promise<void> {
    const entity = await this.findOne(id_piso);
    await this.pisosRepository.remove(entity);
  }
}