import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateLocalidadesDto } from './dto/create-localidades.dto';
import { UpdateLocalidadesDto } from './dto/update-localidades.dto';
import { Localidades } from './entities/localidades.entity';

@Injectable()
export class LocalidadesService {
  constructor(
    @InjectRepository(Localidades)
    private readonly localidadesRepository: Repository<Localidades>,
  ) {}

  async create(createDto: CreateLocalidadesDto): Promise<Localidades> {
    const entity = this.localidadesRepository.create(createDto);
    return await this.localidadesRepository.save(entity);
  }

  async findAll(): Promise<Localidades[]> {
    return await this.localidadesRepository.find();
  }

  async findOne(id_localidad: number): Promise<Localidades> {
    const entity = await this.localidadesRepository.findOne({
      where: { id_localidad } as any,
    });

    if (!entity) {
      throw new NotFoundException(`Localidades with id_localidad ${id_localidad} not found`);
    }

    return entity;
  }

  async update(id_localidad: number, updateDto: UpdateLocalidadesDto): Promise<Localidades> {
    const entity = await this.findOne(id_localidad);
    Object.assign(entity, updateDto);
    return await this.localidadesRepository.save(entity);
  }

  async remove(id_localidad: number): Promise<void> {
    const entity = await this.findOne(id_localidad);
    await this.localidadesRepository.remove(entity);
  }
}