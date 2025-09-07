import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePosgradosTransaccionesDetallesDesgloseDto } from './dto/create-posgrados_transacciones_detalles_desglose.dto';
import { UpdatePosgradosTransaccionesDetallesDesgloseDto } from './dto/update-posgrados_transacciones_detalles_desglose.dto';
import { PosgradosTransaccionesDetallesDesglose } from './entities/posgrados_transacciones_detalles_desglose.entity';

@Injectable()
export class PosgradosTransaccionesDetallesDesgloseService {
  constructor(
    @InjectRepository(PosgradosTransaccionesDetallesDesglose)
    private readonly posgradosTransaccionesDetallesDesgloseRepository: Repository<PosgradosTransaccionesDetallesDesglose>,
  ) {}

  async create(createDto: CreatePosgradosTransaccionesDetallesDesgloseDto): Promise<PosgradosTransaccionesDetallesDesglose> {
    const entity = this.posgradosTransaccionesDetallesDesgloseRepository.create(createDto);
    return await this.posgradosTransaccionesDetallesDesgloseRepository.save(entity);
  }

  async findAll(): Promise<PosgradosTransaccionesDetallesDesglose[]> {
    return await this.posgradosTransaccionesDetallesDesgloseRepository.find();
  }

  async findOne(id_transaccion_desglose: number): Promise<PosgradosTransaccionesDetallesDesglose> {
    const entity = await this.posgradosTransaccionesDetallesDesgloseRepository.findOne({
      where: { id_transaccion_desglose } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PosgradosTransaccionesDetallesDesglose with id_transaccion_desglose ${id_transaccion_desglose} not found`);
    }

    return entity;
  }

  async update(id_transaccion_desglose: number, updateDto: UpdatePosgradosTransaccionesDetallesDesgloseDto): Promise<PosgradosTransaccionesDetallesDesglose> {
    const entity = await this.findOne(id_transaccion_desglose);
    Object.assign(entity, updateDto);
    return await this.posgradosTransaccionesDetallesDesgloseRepository.save(entity);
  }

  async remove(id_transaccion_desglose: number): Promise<void> {
    const entity = await this.findOne(id_transaccion_desglose);
    await this.posgradosTransaccionesDetallesDesgloseRepository.remove(entity);
  }
}