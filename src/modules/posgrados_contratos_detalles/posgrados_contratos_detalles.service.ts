import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePosgradosContratosDetallesDto } from './dto/create-posgrados_contratos_detalles.dto';
import { UpdatePosgradosContratosDetallesDto } from './dto/update-posgrados_contratos_detalles.dto';
import { PosgradosContratosDetalles } from './entities/posgrados_contratos_detalles.entity';

@Injectable()
export class PosgradosContratosDetallesService {
  constructor(
    @InjectRepository(PosgradosContratosDetalles)
    private readonly posgradosContratosDetallesRepository: Repository<PosgradosContratosDetalles>,
  ) {}

  async create(createDto: CreatePosgradosContratosDetallesDto): Promise<PosgradosContratosDetalles> {
    const entity = this.posgradosContratosDetallesRepository.create(createDto);
    return await this.posgradosContratosDetallesRepository.save(entity);
  }

  async findAll(): Promise<PosgradosContratosDetalles[]> {
    return await this.posgradosContratosDetallesRepository.find();
  }

  async findOne(id_posgrado_contrato_detalle: number): Promise<PosgradosContratosDetalles> {
    const entity = await this.posgradosContratosDetallesRepository.findOne({
      where: { id_posgrado_contrato_detalle } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PosgradosContratosDetalles with id_posgrado_contrato_detalle ${id_posgrado_contrato_detalle} not found`);
    }

    return entity;
  }

  async update(id_posgrado_contrato_detalle: number, updateDto: UpdatePosgradosContratosDetallesDto): Promise<PosgradosContratosDetalles> {
    const entity = await this.findOne(id_posgrado_contrato_detalle);
    Object.assign(entity, updateDto);
    return await this.posgradosContratosDetallesRepository.save(entity);
  }

  async remove(id_posgrado_contrato_detalle: number): Promise<void> {
    const entity = await this.findOne(id_posgrado_contrato_detalle);
    await this.posgradosContratosDetallesRepository.remove(entity);
  }
}