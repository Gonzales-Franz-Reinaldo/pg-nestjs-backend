import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateModulosDto } from './dto/create-modulos.dto';
import { UpdateModulosDto } from './dto/update-modulos.dto';
import { Modulos } from './entities/modulos.entity';

@Injectable()
export class ModulosService {
  constructor(
    @InjectRepository(Modulos)
    private readonly modulosRepository: Repository<Modulos>,
  ) {}

  async create(createDto: CreateModulosDto): Promise<Modulos> {
    const entity = this.modulosRepository.create(createDto);
    return await this.modulosRepository.save(entity);
  }

  async findAll(): Promise<Modulos[]> {
    return await this.modulosRepository.find();
  }

  async findOne(id_modulo: number): Promise<Modulos> {
    const entity = await this.modulosRepository.findOne({
      where: { id_modulo } as any,
    });

    if (!entity) {
      throw new NotFoundException(`Modulos with id_modulo ${id_modulo} not found`);
    }

    return entity;
  }

  async update(id_modulo: number, updateDto: UpdateModulosDto): Promise<Modulos> {
    const entity = await this.findOne(id_modulo);
    Object.assign(entity, updateDto);
    return await this.modulosRepository.save(entity);
  }

  async remove(id_modulo: number): Promise<void> {
    const entity = await this.findOne(id_modulo);
    await this.modulosRepository.remove(entity);
  }
}