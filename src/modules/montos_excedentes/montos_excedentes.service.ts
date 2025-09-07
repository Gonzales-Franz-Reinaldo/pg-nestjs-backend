import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMontosExcedentesDto } from './dto/create-montos_excedentes.dto';
import { UpdateMontosExcedentesDto } from './dto/update-montos_excedentes.dto';
import { MontosExcedentes } from './entities/montos_excedentes.entity';

@Injectable()
export class MontosExcedentesService {
  constructor(
    @InjectRepository(MontosExcedentes)
    private readonly montosExcedentesRepository: Repository<MontosExcedentes>,
  ) {}

  async create(createDto: CreateMontosExcedentesDto): Promise<MontosExcedentes> {
    const entity = this.montosExcedentesRepository.create(createDto);
    return await this.montosExcedentesRepository.save(entity);
  }

  async findAll(): Promise<MontosExcedentes[]> {
    return await this.montosExcedentesRepository.find();
  }

  async findOne(id_monto_excedente: number): Promise<MontosExcedentes> {
    const entity = await this.montosExcedentesRepository.findOne({
      where: { id_monto_excedente } as any,
    });

    if (!entity) {
      throw new NotFoundException(`MontosExcedentes with id_monto_excedente ${id_monto_excedente} not found`);
    }

    return entity;
  }

  async update(id_monto_excedente: number, updateDto: UpdateMontosExcedentesDto): Promise<MontosExcedentes> {
    const entity = await this.findOne(id_monto_excedente);
    Object.assign(entity, updateDto);
    return await this.montosExcedentesRepository.save(entity);
  }

  async remove(id_monto_excedente: number): Promise<void> {
    const entity = await this.findOne(id_monto_excedente);
    await this.montosExcedentesRepository.remove(entity);
  }
}