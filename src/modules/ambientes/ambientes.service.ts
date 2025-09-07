import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateAmbientesDto } from './dto/create-ambientes.dto';
import { UpdateAmbientesDto } from './dto/update-ambientes.dto';
import { Ambientes } from './entities/ambientes.entity';

@Injectable()
export class AmbientesService {
  constructor(
    @InjectRepository(Ambientes)
    private readonly ambientesRepository: Repository<Ambientes>,
  ) {}

  async create(createDto: CreateAmbientesDto): Promise<Ambientes> {
    const entity = this.ambientesRepository.create(createDto);
    return await this.ambientesRepository.save(entity);
  }

  async findAll(): Promise<Ambientes[]> {
    return await this.ambientesRepository.find();
  }

  async findOne(id_ambiente: number): Promise<Ambientes> {
    const entity = await this.ambientesRepository.findOne({
      where: { id_ambiente } as any,
    });

    if (!entity) {
      throw new NotFoundException(`Ambientes with id_ambiente ${id_ambiente} not found`);
    }

    return entity;
  }

  async update(id_ambiente: number, updateDto: UpdateAmbientesDto): Promise<Ambientes> {
    const entity = await this.findOne(id_ambiente);
    Object.assign(entity, updateDto);
    return await this.ambientesRepository.save(entity);
  }

  async remove(id_ambiente: number): Promise<void> {
    const entity = await this.findOne(id_ambiente);
    await this.ambientesRepository.remove(entity);
  }
}