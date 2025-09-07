import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCuentasCargosPosgradosConceptosDto } from './dto/create-cuentas_cargos_posgrados_conceptos.dto';
import { UpdateCuentasCargosPosgradosConceptosDto } from './dto/update-cuentas_cargos_posgrados_conceptos.dto';
import { CuentasCargosPosgradosConceptos } from './entities/cuentas_cargos_posgrados_conceptos.entity';

@Injectable()
export class CuentasCargosPosgradosConceptosService {
  constructor(
    @InjectRepository(CuentasCargosPosgradosConceptos)
    private readonly cuentasCargosPosgradosConceptosRepository: Repository<CuentasCargosPosgradosConceptos>,
  ) {}

  async create(createDto: CreateCuentasCargosPosgradosConceptosDto): Promise<CuentasCargosPosgradosConceptos> {
    const entity = this.cuentasCargosPosgradosConceptosRepository.create(createDto);
    return await this.cuentasCargosPosgradosConceptosRepository.save(entity);
  }

  async findAll(): Promise<CuentasCargosPosgradosConceptos[]> {
    return await this.cuentasCargosPosgradosConceptosRepository.find();
  }

  async findOne(id_cuenta_cargo_posgrado_concepto: number): Promise<CuentasCargosPosgradosConceptos> {
    const entity = await this.cuentasCargosPosgradosConceptosRepository.findOne({
      where: { id_cuenta_cargo_posgrado_concepto } as any,
    });

    if (!entity) {
      throw new NotFoundException(`CuentasCargosPosgradosConceptos with id_cuenta_cargo_posgrado_concepto ${id_cuenta_cargo_posgrado_concepto} not found`);
    }

    return entity;
  }

  async update(id_cuenta_cargo_posgrado_concepto: number, updateDto: UpdateCuentasCargosPosgradosConceptosDto): Promise<CuentasCargosPosgradosConceptos> {
    const entity = await this.findOne(id_cuenta_cargo_posgrado_concepto);
    Object.assign(entity, updateDto);
    return await this.cuentasCargosPosgradosConceptosRepository.save(entity);
  }

  async remove(id_cuenta_cargo_posgrado_concepto: number): Promise<void> {
    const entity = await this.findOne(id_cuenta_cargo_posgrado_concepto);
    await this.cuentasCargosPosgradosConceptosRepository.remove(entity);
  }
}