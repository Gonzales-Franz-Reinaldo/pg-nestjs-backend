import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePosgradoCalificacionesDto } from './dto/create-posgrado_calificaciones.dto';
import { UpdatePosgradoCalificacionesDto } from './dto/update-posgrado_calificaciones.dto';
import { PosgradoCalificaciones } from './entities/posgrado_calificaciones.entity';

@Injectable()
export class PosgradoCalificacionesService {
  constructor(
    @InjectRepository(PosgradoCalificaciones)
    private readonly posgradoCalificacionesRepository: Repository<PosgradoCalificaciones>,
  ) {}

  async create(createDto: CreatePosgradoCalificacionesDto): Promise<PosgradoCalificaciones> {
    const entity = this.posgradoCalificacionesRepository.create(createDto);
    return await this.posgradoCalificacionesRepository.save(entity);
  }

  async findAll(): Promise<PosgradoCalificaciones[]> {
    return await this.posgradoCalificacionesRepository.find();
  }

  async findOne(id_postgrado_calificacion: number): Promise<PosgradoCalificaciones> {
    const entity = await this.posgradoCalificacionesRepository.findOne({
      where: { id_postgrado_calificacion } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PosgradoCalificaciones with id_postgrado_calificacion ${id_postgrado_calificacion} not found`);
    }

    return entity;
  }

  async update(id_postgrado_calificacion: number, updateDto: UpdatePosgradoCalificacionesDto): Promise<PosgradoCalificaciones> {
    const entity = await this.findOne(id_postgrado_calificacion);
    Object.assign(entity, updateDto);
    return await this.posgradoCalificacionesRepository.save(entity);
  }

  async remove(id_postgrado_calificacion: number): Promise<void> {
    const entity = await this.findOne(id_postgrado_calificacion);
    await this.posgradoCalificacionesRepository.remove(entity);
  }
}