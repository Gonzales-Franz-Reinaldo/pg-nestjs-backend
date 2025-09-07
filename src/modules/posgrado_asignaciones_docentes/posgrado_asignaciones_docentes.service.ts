import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePosgradoAsignacionesDocentesDto } from './dto/create-posgrado_asignaciones_docentes.dto';
import { UpdatePosgradoAsignacionesDocentesDto } from './dto/update-posgrado_asignaciones_docentes.dto';
import { PosgradoAsignacionesDocentes } from './entities/posgrado_asignaciones_docentes.entity';

@Injectable()
export class PosgradoAsignacionesDocentesService {
  constructor(
    @InjectRepository(PosgradoAsignacionesDocentes)
    private readonly posgradoAsignacionesDocentesRepository: Repository<PosgradoAsignacionesDocentes>,
  ) {}

  async create(createDto: CreatePosgradoAsignacionesDocentesDto): Promise<PosgradoAsignacionesDocentes> {
    const entity = this.posgradoAsignacionesDocentesRepository.create(createDto);
    return await this.posgradoAsignacionesDocentesRepository.save(entity);
  }

  async findAll(): Promise<PosgradoAsignacionesDocentes[]> {
    return await this.posgradoAsignacionesDocentesRepository.find();
  }

  async findOne(id_posgrado_asignacion_docente: number): Promise<PosgradoAsignacionesDocentes> {
    const entity = await this.posgradoAsignacionesDocentesRepository.findOne({
      where: { id_posgrado_asignacion_docente } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PosgradoAsignacionesDocentes with id_posgrado_asignacion_docente ${id_posgrado_asignacion_docente} not found`);
    }

    return entity;
  }

  async update(id_posgrado_asignacion_docente: number, updateDto: UpdatePosgradoAsignacionesDocentesDto): Promise<PosgradoAsignacionesDocentes> {
    const entity = await this.findOne(id_posgrado_asignacion_docente);
    Object.assign(entity, updateDto);
    return await this.posgradoAsignacionesDocentesRepository.save(entity);
  }

  async remove(id_posgrado_asignacion_docente: number): Promise<void> {
    const entity = await this.findOne(id_posgrado_asignacion_docente);
    await this.posgradoAsignacionesDocentesRepository.remove(entity);
  }
}