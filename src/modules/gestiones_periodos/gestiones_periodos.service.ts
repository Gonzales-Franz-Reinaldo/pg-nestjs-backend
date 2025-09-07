import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateGestionesPeriodosDto } from './dto/create-gestiones_periodos.dto';
import { UpdateGestionesPeriodosDto } from './dto/update-gestiones_periodos.dto';
import { GestionesPeriodos } from './entities/gestiones_periodos.entity';

@Injectable()
export class GestionesPeriodosService {
  constructor(
    @InjectRepository(GestionesPeriodos)
    private readonly gestionesPeriodosRepository: Repository<GestionesPeriodos>,
  ) {}

  async create(createDto: CreateGestionesPeriodosDto): Promise<GestionesPeriodos> {
    const entity = this.gestionesPeriodosRepository.create(createDto);
    return await this.gestionesPeriodosRepository.save(entity);
  }

  async findAll(): Promise<GestionesPeriodos[]> {
    return await this.gestionesPeriodosRepository.find();
  }

  async findOne(id_gestion_periodo: number): Promise<GestionesPeriodos> {
    const entity = await this.gestionesPeriodosRepository.findOne({
      where: { id_gestion_periodo } as any,
    });

    if (!entity) {
      throw new NotFoundException(`GestionesPeriodos with id_gestion_periodo ${id_gestion_periodo} not found`);
    }

    return entity;
  }

  async update(id_gestion_periodo: number, updateDto: UpdateGestionesPeriodosDto): Promise<GestionesPeriodos> {
    const entity = await this.findOne(id_gestion_periodo);
    Object.assign(entity, updateDto);
    return await this.gestionesPeriodosRepository.save(entity);
  }

  async remove(id_gestion_periodo: number): Promise<void> {
    const entity = await this.findOne(id_gestion_periodo);
    await this.gestionesPeriodosRepository.remove(entity);
  }
}