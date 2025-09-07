import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePosgradosTransaccionesDetallesDto } from './dto/create-posgrados_transacciones_detalles.dto';
import { UpdatePosgradosTransaccionesDetallesDto } from './dto/update-posgrados_transacciones_detalles.dto';
import { PosgradosTransaccionesDetalles } from './entities/posgrados_transacciones_detalles.entity';

@Injectable()
export class PosgradosTransaccionesDetallesService {
  constructor(
    @InjectRepository(PosgradosTransaccionesDetalles)
    private readonly posgradosTransaccionesDetallesRepository: Repository<PosgradosTransaccionesDetalles>,
  ) {}

  async create(createDto: CreatePosgradosTransaccionesDetallesDto): Promise<PosgradosTransaccionesDetalles> {
    const entity = this.posgradosTransaccionesDetallesRepository.create(createDto);
    return await this.posgradosTransaccionesDetallesRepository.save(entity);
  }

  async findAll(): Promise<PosgradosTransaccionesDetalles[]> {
    return await this.posgradosTransaccionesDetallesRepository.find();
  }

  async findOne(id_posgrado_transaccion_detalle: number): Promise<PosgradosTransaccionesDetalles> {
    const entity = await this.posgradosTransaccionesDetallesRepository.findOne({
      where: { id_posgrado_transaccion_detalle } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PosgradosTransaccionesDetalles with id_posgrado_transaccion_detalle ${id_posgrado_transaccion_detalle} not found`);
    }

    return entity;
  }

  async update(id_posgrado_transaccion_detalle: number, updateDto: UpdatePosgradosTransaccionesDetallesDto): Promise<PosgradosTransaccionesDetalles> {
    const entity = await this.findOne(id_posgrado_transaccion_detalle);
    Object.assign(entity, updateDto);
    return await this.posgradosTransaccionesDetallesRepository.save(entity);
  }

  async remove(id_posgrado_transaccion_detalle: number): Promise<void> {
    const entity = await this.findOne(id_posgrado_transaccion_detalle);
    await this.posgradosTransaccionesDetallesRepository.remove(entity);
  }
}