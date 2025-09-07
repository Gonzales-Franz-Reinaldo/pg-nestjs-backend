import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCarrerasDto } from './dto/create-carreras.dto';
import { UpdateCarrerasDto } from './dto/update-carreras.dto';
import { Carreras } from './entities/carreras.entity';

@Injectable()
export class CarrerasService {
  constructor(
    @InjectRepository(Carreras)
    private readonly carrerasRepository: Repository<Carreras>,
  ) {}

  async create(createDto: CreateCarrerasDto): Promise<Carreras> {
    const entity = this.carrerasRepository.create(createDto);
    return await this.carrerasRepository.save(entity);
  }

  async findAll(): Promise<Carreras[]> {
    return await this.carrerasRepository.find();
  }

  async findOne(id_carrera: number): Promise<Carreras> {
    const entity = await this.carrerasRepository.findOne({
      where: { id_carrera } as any,
    });

    if (!entity) {
      throw new NotFoundException(`Carreras with id_carrera ${id_carrera} not found`);
    }

    return entity;
  }

  async update(id_carrera: number, updateDto: UpdateCarrerasDto): Promise<Carreras> {
    const entity = await this.findOne(id_carrera);
    Object.assign(entity, updateDto);
    return await this.carrerasRepository.save(entity);
  }

  async remove(id_carrera: number): Promise<void> {
    const entity = await this.findOne(id_carrera);
    await this.carrerasRepository.remove(entity);
  }
}