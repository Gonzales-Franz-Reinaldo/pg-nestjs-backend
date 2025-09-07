import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePosgradosTransaccionesDto } from './dto/create-posgrados_transacciones.dto';
import { UpdatePosgradosTransaccionesDto } from './dto/update-posgrados_transacciones.dto';
import { PosgradosTransacciones } from './entities/posgrados_transacciones.entity';

@Injectable()
export class PosgradosTransaccionesService {
  constructor(
    @InjectRepository(PosgradosTransacciones)
    private readonly posgradosTransaccionesRepository: Repository<PosgradosTransacciones>,
  ) {}

  async create(createDto: CreatePosgradosTransaccionesDto): Promise<PosgradosTransacciones> {
    const entity = this.posgradosTransaccionesRepository.create(createDto);
    return await this.posgradosTransaccionesRepository.save(entity);
  }

  async findAll(): Promise<PosgradosTransacciones[]> {
    return await this.posgradosTransaccionesRepository.find();
  }

  async findOne(id_posgrado_transaccion: number): Promise<PosgradosTransacciones> {
    const entity = await this.posgradosTransaccionesRepository.findOne({
      where: { id_posgrado_transaccion } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PosgradosTransacciones with id_posgrado_transaccion ${id_posgrado_transaccion} not found`);
    }

    return entity;
  }

  async update(id_posgrado_transaccion: number, updateDto: UpdatePosgradosTransaccionesDto): Promise<PosgradosTransacciones> {
    const entity = await this.findOne(id_posgrado_transaccion);
    Object.assign(entity, updateDto);
    return await this.posgradosTransaccionesRepository.save(entity);
  }

  async remove(id_posgrado_transaccion: number): Promise<void> {
    const entity = await this.findOne(id_posgrado_transaccion);
    await this.posgradosTransaccionesRepository.remove(entity);
  }
}