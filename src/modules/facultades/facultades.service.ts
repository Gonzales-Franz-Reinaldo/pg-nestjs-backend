import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateFacultadesDto } from './dto/create-facultades.dto';
import { UpdateFacultadesDto } from './dto/update-facultades.dto';
import { Facultades } from './entities/facultades.entity';

@Injectable()
export class FacultadesService {
  constructor(
    @InjectRepository(Facultades)
    private readonly facultadesRepository: Repository<Facultades>,
  ) {}

  async create(createDto: CreateFacultadesDto): Promise<Facultades> {
    const entity = this.facultadesRepository.create(createDto);
    return await this.facultadesRepository.save(entity);
  }

  async findAll(): Promise<Facultades[]> {
    return await this.facultadesRepository.find();
  }

  async findOne(id_facultad: number): Promise<Facultades> {
    const entity = await this.facultadesRepository.findOne({
      where: { id_facultad } as any,
    });

    if (!entity) {
      throw new NotFoundException(`Facultades with id_facultad ${id_facultad} not found`);
    }

    return entity;
  }

  async update(id_facultad: number, updateDto: UpdateFacultadesDto): Promise<Facultades> {
    const entity = await this.findOne(id_facultad);
    Object.assign(entity, updateDto);
    return await this.facultadesRepository.save(entity);
  }

  async remove(id_facultad: number): Promise<void> {
    const entity = await this.findOne(id_facultad);
    await this.facultadesRepository.remove(entity);
  }
}