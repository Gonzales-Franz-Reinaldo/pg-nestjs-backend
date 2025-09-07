import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateEdificiosDto } from './dto/create-edificios.dto';
import { UpdateEdificiosDto } from './dto/update-edificios.dto';
import { Edificios } from './entities/edificios.entity';

@Injectable()
export class EdificiosService {
  constructor(
    @InjectRepository(Edificios)
    private readonly edificiosRepository: Repository<Edificios>,
  ) {}

  async create(createDto: CreateEdificiosDto): Promise<Edificios> {
    const entity = this.edificiosRepository.create(createDto);
    return await this.edificiosRepository.save(entity);
  }

  async findAll(): Promise<Edificios[]> {
    return await this.edificiosRepository.find();
  }

  async findOne(id_edificio: number): Promise<Edificios> {
    const entity = await this.edificiosRepository.findOne({
      where: { id_edificio } as any,
    });

    if (!entity) {
      throw new NotFoundException(`Edificios with id_edificio ${id_edificio} not found`);
    }

    return entity;
  }

  async update(id_edificio: number, updateDto: UpdateEdificiosDto): Promise<Edificios> {
    const entity = await this.findOne(id_edificio);
    Object.assign(entity, updateDto);
    return await this.edificiosRepository.save(entity);
  }

  async remove(id_edificio: number): Promise<void> {
    const entity = await this.findOne(id_edificio);
    await this.edificiosRepository.remove(entity);
  }
}