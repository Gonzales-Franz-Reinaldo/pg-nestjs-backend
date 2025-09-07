import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCuentasCargosConceptosPosgradosDto } from './dto/create-cuentas_cargos_conceptos_posgrados.dto';
import { UpdateCuentasCargosConceptosPosgradosDto } from './dto/update-cuentas_cargos_conceptos_posgrados.dto';
import { CuentasCargosConceptosPosgrados } from './entities/cuentas_cargos_conceptos_posgrados.entity';

@Injectable()
export class CuentasCargosConceptosPosgradosService {
  constructor(
    @InjectRepository(CuentasCargosConceptosPosgrados)
    private readonly cuentasCargosConceptosPosgradosRepository: Repository<CuentasCargosConceptosPosgrados>,
  ) {}

  async create(createDto: CreateCuentasCargosConceptosPosgradosDto): Promise<CuentasCargosConceptosPosgrados> {
    const entity = this.cuentasCargosConceptosPosgradosRepository.create(createDto);
    return await this.cuentasCargosConceptosPosgradosRepository.save(entity);
  }

  async findAll(): Promise<CuentasCargosConceptosPosgrados[]> {
    return await this.cuentasCargosConceptosPosgradosRepository.find();
  }

  async findOne(id_cuenta_cargo_concepto_posgrado: number): Promise<CuentasCargosConceptosPosgrados> {
    const entity = await this.cuentasCargosConceptosPosgradosRepository.findOne({
      where: { id_cuenta_cargo_concepto_posgrado } as any,
    });

    if (!entity) {
      throw new NotFoundException(`CuentasCargosConceptosPosgrados with id_cuenta_cargo_concepto_posgrado ${id_cuenta_cargo_concepto_posgrado} not found`);
    }

    return entity;
  }

  async update(id_cuenta_cargo_concepto_posgrado: number, updateDto: UpdateCuentasCargosConceptosPosgradosDto): Promise<CuentasCargosConceptosPosgrados> {
    const entity = await this.findOne(id_cuenta_cargo_concepto_posgrado);
    Object.assign(entity, updateDto);
    return await this.cuentasCargosConceptosPosgradosRepository.save(entity);
  }

  async remove(id_cuenta_cargo_concepto_posgrado: number): Promise<void> {
    const entity = await this.findOne(id_cuenta_cargo_concepto_posgrado);
    await this.cuentasCargosConceptosPosgradosRepository.remove(entity);
  }
}