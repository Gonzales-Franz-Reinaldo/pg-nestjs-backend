import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProvinciasDto } from './dto/create-provincias.dto';
import { UpdateProvinciasDto } from './dto/update-provincias.dto';
import { Provincias } from './entities/provincias.entity';

@Injectable()
export class ProvinciasService {
  constructor(
    @InjectRepository(Provincias)
    private readonly provinciasRepository: Repository<Provincias>,
  ) {}

  async create(createDto: CreateProvinciasDto): Promise<Provincias> {
    const entity = this.provinciasRepository.create(createDto);
    return await this.provinciasRepository.save(entity);
  }

  async findAll(): Promise<Provincias[]> {
    return await this.provinciasRepository.find();
  }

  async findOne(id_provincia: number): Promise<Provincias> {
    const entity = await this.provinciasRepository.findOne({
      where: { id_provincia } as any,
    });

    if (!entity) {
      throw new NotFoundException(`Provincias with id_provincia ${id_provincia} not found`);
    }

    return entity;
  }

  async update(id_provincia: number, updateDto: UpdateProvinciasDto): Promise<Provincias> {
    const entity = await this.findOne(id_provincia);
    Object.assign(entity, updateDto);
    return await this.provinciasRepository.save(entity);
  }

  async remove(id_provincia: number): Promise<void> {
    const entity = await this.findOne(id_provincia);
    await this.provinciasRepository.remove(entity);
  }
}