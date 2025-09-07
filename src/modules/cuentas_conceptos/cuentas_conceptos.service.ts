import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCuentasConceptosDto } from './dto/create-cuentas_conceptos.dto';
import { UpdateCuentasConceptosDto } from './dto/update-cuentas_conceptos.dto';
import { CuentasConceptos } from './entities/cuentas_conceptos.entity';

@Injectable()
export class CuentasConceptosService {
  constructor(
    @InjectRepository(CuentasConceptos)
    private readonly cuentasConceptosRepository: Repository<CuentasConceptos>,
  ) {}

  async create(createDto: CreateCuentasConceptosDto): Promise<CuentasConceptos> {
    const entity = this.cuentasConceptosRepository.create(createDto);
    return await this.cuentasConceptosRepository.save(entity);
  }

  async findAll(): Promise<CuentasConceptos[]> {
    return await this.cuentasConceptosRepository.find();
  }

  async findOne(id_cuenta_concepto: number): Promise<CuentasConceptos> {
    const entity = await this.cuentasConceptosRepository.findOne({
      where: { id_cuenta_concepto } as any,
    });

    if (!entity) {
      throw new NotFoundException(`CuentasConceptos with id_cuenta_concepto ${id_cuenta_concepto} not found`);
    }

    return entity;
  }

  async update(id_cuenta_concepto: number, updateDto: UpdateCuentasConceptosDto): Promise<CuentasConceptos> {
    const entity = await this.findOne(id_cuenta_concepto);
    Object.assign(entity, updateDto);
    return await this.cuentasConceptosRepository.save(entity);
  }

  async remove(id_cuenta_concepto: number): Promise<void> {
    const entity = await this.findOne(id_cuenta_concepto);
    await this.cuentasConceptosRepository.remove(entity);
  }
}