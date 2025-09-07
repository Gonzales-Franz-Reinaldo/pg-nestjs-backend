import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePisosBloquesDto } from './dto/create-pisos_bloques.dto';
import { UpdatePisosBloquesDto } from './dto/update-pisos_bloques.dto';
import { PisosBloques } from './entities/pisos_bloques.entity';

@Injectable()
export class PisosBloquesService {
  constructor(
    @InjectRepository(PisosBloques)
    private readonly pisosBloquesRepository: Repository<PisosBloques>,
  ) {}

  async create(createDto: CreatePisosBloquesDto): Promise<PisosBloques> {
    const entity = this.pisosBloquesRepository.create(createDto);
    return await this.pisosBloquesRepository.save(entity);
  }

  async findAll(): Promise<PisosBloques[]> {
    return await this.pisosBloquesRepository.find();
  }

  async findOne(id_piso_bloque: number): Promise<PisosBloques> {
    const entity = await this.pisosBloquesRepository.findOne({
      where: { id_piso_bloque } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PisosBloques with id_piso_bloque ${id_piso_bloque} not found`);
    }

    return entity;
  }

  async update(id_piso_bloque: number, updateDto: UpdatePisosBloquesDto): Promise<PisosBloques> {
    const entity = await this.findOne(id_piso_bloque);
    Object.assign(entity, updateDto);
    return await this.pisosBloquesRepository.save(entity);
  }

  async remove(id_piso_bloque: number): Promise<void> {
    const entity = await this.findOne(id_piso_bloque);
    await this.pisosBloquesRepository.remove(entity);
  }
}