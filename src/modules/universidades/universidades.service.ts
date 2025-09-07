import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUniversidadesDto } from './dto/create-universidades.dto';
import { UpdateUniversidadesDto } from './dto/update-universidades.dto';
import { Universidades } from './entities/universidades.entity';

@Injectable()
export class UniversidadesService {
  constructor(
    @InjectRepository(Universidades)
    private readonly universidadesRepository: Repository<Universidades>,
  ) {}

  async create(createDto: CreateUniversidadesDto): Promise<Universidades> {
    const entity = this.universidadesRepository.create(createDto);
    return await this.universidadesRepository.save(entity);
  }

  async findAll(): Promise<Universidades[]> {
    return await this.universidadesRepository.find();
  }

  async findOne(id_universidad: number): Promise<Universidades> {
    const entity = await this.universidadesRepository.findOne({
      where: { id_universidad } as any,
    });

    if (!entity) {
      throw new NotFoundException(`Universidades with id_universidad ${id_universidad} not found`);
    }

    return entity;
  }

  async update(id_universidad: number, updateDto: UpdateUniversidadesDto): Promise<Universidades> {
    const entity = await this.findOne(id_universidad);
    Object.assign(entity, updateDto);
    return await this.universidadesRepository.save(entity);
  }

  async remove(id_universidad: number): Promise<void> {
    const entity = await this.findOne(id_universidad);
    await this.universidadesRepository.remove(entity);
  }
}