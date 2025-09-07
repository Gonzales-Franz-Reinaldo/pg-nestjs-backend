import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateEmisionCedulasDto } from './dto/create-emision_cedulas.dto';
import { UpdateEmisionCedulasDto } from './dto/update-emision_cedulas.dto';
import { EmisionCedulas } from './entities/emision_cedulas.entity';

@Injectable()
export class EmisionCedulasService {
  constructor(
    @InjectRepository(EmisionCedulas)
    private readonly emisionCedulasRepository: Repository<EmisionCedulas>,
  ) {}

  async create(createDto: CreateEmisionCedulasDto): Promise<EmisionCedulas> {
    const entity = this.emisionCedulasRepository.create(createDto);
    return await this.emisionCedulasRepository.save(entity);
  }

  async findAll(): Promise<EmisionCedulas[]> {
    return await this.emisionCedulasRepository.find();
  }

  async findOne(id_emision_cedula: number): Promise<EmisionCedulas> {
    const entity = await this.emisionCedulasRepository.findOne({
      where: { id_emision_cedula } as any,
    });

    if (!entity) {
      throw new NotFoundException(`EmisionCedulas with id_emision_cedula ${id_emision_cedula} not found`);
    }

    return entity;
  }

  async update(id_emision_cedula: number, updateDto: UpdateEmisionCedulasDto): Promise<EmisionCedulas> {
    const entity = await this.findOne(id_emision_cedula);
    Object.assign(entity, updateDto);
    return await this.emisionCedulasRepository.save(entity);
  }

  async remove(id_emision_cedula: number): Promise<void> {
    const entity = await this.findOne(id_emision_cedula);
    await this.emisionCedulasRepository.remove(entity);
  }
}