import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCuentasCargosPosgradosDto } from './dto/create-cuentas_cargos_posgrados.dto';
import { UpdateCuentasCargosPosgradosDto } from './dto/update-cuentas_cargos_posgrados.dto';
import { CuentasCargosPosgrados } from './entities/cuentas_cargos_posgrados.entity';

@Injectable()
export class CuentasCargosPosgradosService {
  constructor(
    @InjectRepository(CuentasCargosPosgrados)
    private readonly cuentasCargosPosgradosRepository: Repository<CuentasCargosPosgrados>,
  ) {}

  async create(createDto: CreateCuentasCargosPosgradosDto): Promise<CuentasCargosPosgrados> {
    const entity = this.cuentasCargosPosgradosRepository.create(createDto);
    return await this.cuentasCargosPosgradosRepository.save(entity);
  }

  async findAll(): Promise<CuentasCargosPosgrados[]> {
    return await this.cuentasCargosPosgradosRepository.find();
  }

  async findOne(id_cuenta_cargo_posgrado: number): Promise<CuentasCargosPosgrados> {
    const entity = await this.cuentasCargosPosgradosRepository.findOne({
      where: { id_cuenta_cargo_posgrado } as any,
    });

    if (!entity) {
      throw new NotFoundException(`CuentasCargosPosgrados with id_cuenta_cargo_posgrado ${id_cuenta_cargo_posgrado} not found`);
    }

    return entity;
  }

  async update(id_cuenta_cargo_posgrado: number, updateDto: UpdateCuentasCargosPosgradosDto): Promise<CuentasCargosPosgrados> {
    const entity = await this.findOne(id_cuenta_cargo_posgrado);
    Object.assign(entity, updateDto);
    return await this.cuentasCargosPosgradosRepository.save(entity);
  }

  async remove(id_cuenta_cargo_posgrado: number): Promise<void> {
    const entity = await this.findOne(id_cuenta_cargo_posgrado);
    await this.cuentasCargosPosgradosRepository.remove(entity);
  }
}