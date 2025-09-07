import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateAreasDto } from './dto/create-areas.dto';
import { UpdateAreasDto } from './dto/update-areas.dto';
import { Areas } from './entities/areas.entity';

@Injectable()
export class AreasService {
  constructor(
    @InjectRepository(Areas)
    private readonly areasRepository: Repository<Areas>,
  ) {}

  async create(createDto: CreateAreasDto): Promise<Areas> {
    const entity = this.areasRepository.create(createDto);
    return await this.areasRepository.save(entity);
  }

  async findAll(): Promise<Areas[]> {
    return await this.areasRepository.find();
  }

  async findOne(id_area: number): Promise<Areas> {
    const entity = await this.areasRepository.findOne({
      where: { id_area } as any,
    });

    if (!entity) {
      throw new NotFoundException(`Areas with id_area ${id_area} not found`);
    }

    return entity;
  }

  async update(id_area: number, updateDto: UpdateAreasDto): Promise<Areas> {
    const entity = await this.findOne(id_area);
    Object.assign(entity, updateDto);
    return await this.areasRepository.save(entity);
  }

  async remove(id_area: number): Promise<void> {
    const entity = await this.findOne(id_area);
    await this.areasRepository.remove(entity);
  }
}