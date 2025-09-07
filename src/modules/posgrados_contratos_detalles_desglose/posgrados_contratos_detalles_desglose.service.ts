import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePosgradosContratosDetallesDesgloseDto } from './dto/create-posgrados_contratos_detalles_desglose.dto';
import { UpdatePosgradosContratosDetallesDesgloseDto } from './dto/update-posgrados_contratos_detalles_desglose.dto';
import { PosgradosContratosDetallesDesglose } from './entities/posgrados_contratos_detalles_desglose.entity';

@Injectable()
export class PosgradosContratosDetallesDesgloseService {
  constructor(
    @InjectRepository(PosgradosContratosDetallesDesglose)
    private readonly posgradosContratosDetallesDesgloseRepository: Repository<PosgradosContratosDetallesDesglose>,
  ) {}

  async create(createDto: CreatePosgradosContratosDetallesDesgloseDto): Promise<PosgradosContratosDetallesDesglose> {
    const entity = this.posgradosContratosDetallesDesgloseRepository.create(createDto);
    return await this.posgradosContratosDetallesDesgloseRepository.save(entity);
  }

  async findAll(): Promise<PosgradosContratosDetallesDesglose[]> {
    return await this.posgradosContratosDetallesDesgloseRepository.find();
  }

  async findOne(id_posgrado_desglose: number): Promise<PosgradosContratosDetallesDesglose> {
    const entity = await this.posgradosContratosDetallesDesgloseRepository.findOne({
      where: { id_posgrado_desglose } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PosgradosContratosDetallesDesglose with id_posgrado_desglose ${id_posgrado_desglose} not found`);
    }

    return entity;
  }

  async update(id_posgrado_desglose: number, updateDto: UpdatePosgradosContratosDetallesDesgloseDto): Promise<PosgradosContratosDetallesDesglose> {
    const entity = await this.findOne(id_posgrado_desglose);
    Object.assign(entity, updateDto);
    return await this.posgradosContratosDetallesDesgloseRepository.save(entity);
  }

  async remove(id_posgrado_desglose: number): Promise<void> {
    const entity = await this.findOne(id_posgrado_desglose);
    await this.posgradosContratosDetallesDesgloseRepository.remove(entity);
  }
}