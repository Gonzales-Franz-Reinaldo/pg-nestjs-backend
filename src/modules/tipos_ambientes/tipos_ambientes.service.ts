import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTiposAmbientesDto } from './dto/create-tipos_ambientes.dto';
import { UpdateTiposAmbientesDto } from './dto/update-tipos_ambientes.dto';
import { TiposAmbientes } from './entities/tipos_ambientes.entity';

@Injectable()
export class TiposAmbientesService {
  constructor(
    @InjectRepository(TiposAmbientes)
    private readonly tiposAmbientesRepository: Repository<TiposAmbientes>,
  ) {}

  async create(createDto: CreateTiposAmbientesDto): Promise<TiposAmbientes> {
    const entity = this.tiposAmbientesRepository.create(createDto);
    return await this.tiposAmbientesRepository.save(entity);
  }

  async findAll(): Promise<TiposAmbientes[]> {
    return await this.tiposAmbientesRepository.find();
  }

  async findOne(id_tipo_ambiente: number): Promise<TiposAmbientes> {
    const entity = await this.tiposAmbientesRepository.findOne({
      where: { id_tipo_ambiente } as any,
    });

    if (!entity) {
      throw new NotFoundException(`TiposAmbientes with id_tipo_ambiente ${id_tipo_ambiente} not found`);
    }

    return entity;
  }

  async update(id_tipo_ambiente: number, updateDto: UpdateTiposAmbientesDto): Promise<TiposAmbientes> {
    const entity = await this.findOne(id_tipo_ambiente);
    Object.assign(entity, updateDto);
    return await this.tiposAmbientesRepository.save(entity);
  }

  async remove(id_tipo_ambiente: number): Promise<void> {
    const entity = await this.findOne(id_tipo_ambiente);
    await this.tiposAmbientesRepository.remove(entity);
  }
}