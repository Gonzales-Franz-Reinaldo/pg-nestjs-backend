import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateDiasDto } from './dto/create-dias.dto';
import { UpdateDiasDto } from './dto/update-dias.dto';
import { Dias } from './entities/dias.entity';

@Injectable()
export class DiasService {
  constructor(
    @InjectRepository(Dias)
    private readonly diasRepository: Repository<Dias>,
  ) {}

  async create(createDto: CreateDiasDto): Promise<Dias> {
    const entity = this.diasRepository.create(createDto);
    return await this.diasRepository.save(entity);
  }

  async findAll(): Promise<Dias[]> {
    return await this.diasRepository.find();
  }

  async findOne(id_dia: number): Promise<Dias> {
    const entity = await this.diasRepository.findOne({
      where: { id_dia } as any,
    });

    if (!entity) {
      throw new NotFoundException(`Dias with id_dia ${id_dia} not found`);
    }

    return entity;
  }

  async update(id_dia: number, updateDto: UpdateDiasDto): Promise<Dias> {
    const entity = await this.findOne(id_dia);
    Object.assign(entity, updateDto);
    return await this.diasRepository.save(entity);
  }

  async remove(id_dia: number): Promise<void> {
    const entity = await this.findOne(id_dia);
    await this.diasRepository.remove(entity);
  }
}