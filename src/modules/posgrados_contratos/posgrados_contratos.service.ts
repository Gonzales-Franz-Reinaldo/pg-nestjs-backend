import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePosgradosContratosDto } from './dto/create-posgrados_contratos.dto';
import { UpdatePosgradosContratosDto } from './dto/update-posgrados_contratos.dto';
import { PosgradosContratos } from './entities/posgrados_contratos.entity';

@Injectable()
export class PosgradosContratosService {
  constructor(
    @InjectRepository(PosgradosContratos)
    private readonly posgradosContratosRepository: Repository<PosgradosContratos>,
  ) {}

  async create(createDto: CreatePosgradosContratosDto): Promise<PosgradosContratos> {
    const entity = this.posgradosContratosRepository.create(createDto);
    return await this.posgradosContratosRepository.save(entity);
  }

  async findAll(): Promise<PosgradosContratos[]> {
    return await this.posgradosContratosRepository.find();
  }

  async findOne(id_posgrado_contrato: number): Promise<PosgradosContratos> {
    const entity = await this.posgradosContratosRepository.findOne({
      where: { id_posgrado_contrato } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PosgradosContratos with id_posgrado_contrato ${id_posgrado_contrato} not found`);
    }

    return entity;
  }

  async update(id_posgrado_contrato: number, updateDto: UpdatePosgradosContratosDto): Promise<PosgradosContratos> {
    const entity = await this.findOne(id_posgrado_contrato);
    Object.assign(entity, updateDto);
    return await this.posgradosContratosRepository.save(entity);
  }

  async remove(id_posgrado_contrato: number): Promise<void> {
    const entity = await this.findOne(id_posgrado_contrato);
    await this.posgradosContratosRepository.remove(entity);
  }
}