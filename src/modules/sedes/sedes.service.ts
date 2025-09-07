import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateSedesDto } from './dto/create-sedes.dto';
import { UpdateSedesDto } from './dto/update-sedes.dto';
import { Sedes } from './entities/sedes.entity';

@Injectable()
export class SedesService {
  constructor(
    @InjectRepository(Sedes)
    private readonly sedesRepository: Repository<Sedes>,
  ) {}

  async create(createDto: CreateSedesDto): Promise<Sedes> {
    const entity = this.sedesRepository.create(createDto);
    return await this.sedesRepository.save(entity);
  }

  async findAll(): Promise<Sedes[]> {
    return await this.sedesRepository.find();
  }

  async findOne(id_sede: number): Promise<Sedes> {
    const entity = await this.sedesRepository.findOne({
      where: { id_sede } as any,
    });

    if (!entity) {
      throw new NotFoundException(`Sedes with id_sede ${id_sede} not found`);
    }

    return entity;
  }

  async update(id_sede: number, updateDto: UpdateSedesDto): Promise<Sedes> {
    const entity = await this.findOne(id_sede);
    Object.assign(entity, updateDto);
    return await this.sedesRepository.save(entity);
  }

  async remove(id_sede: number): Promise<void> {
    const entity = await this.findOne(id_sede);
    await this.sedesRepository.remove(entity);
  }
}