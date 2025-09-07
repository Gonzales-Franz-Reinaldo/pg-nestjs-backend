import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePosgradoAsignacionesHorariosDto } from './dto/create-posgrado_asignaciones_horarios.dto';
import { UpdatePosgradoAsignacionesHorariosDto } from './dto/update-posgrado_asignaciones_horarios.dto';
import { PosgradoAsignacionesHorarios } from './entities/posgrado_asignaciones_horarios.entity';

@Injectable()
export class PosgradoAsignacionesHorariosService {
  constructor(
    @InjectRepository(PosgradoAsignacionesHorarios)
    private readonly posgradoAsignacionesHorariosRepository: Repository<PosgradoAsignacionesHorarios>,
  ) {}

  async create(createDto: CreatePosgradoAsignacionesHorariosDto): Promise<PosgradoAsignacionesHorarios> {
    const entity = this.posgradoAsignacionesHorariosRepository.create(createDto);
    return await this.posgradoAsignacionesHorariosRepository.save(entity);
  }

  async findAll(): Promise<PosgradoAsignacionesHorarios[]> {
    return await this.posgradoAsignacionesHorariosRepository.find();
  }

  async findOne(id_posgrado_asignacion_horario: number): Promise<PosgradoAsignacionesHorarios> {
    const entity = await this.posgradoAsignacionesHorariosRepository.findOne({
      where: { id_posgrado_asignacion_horario } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PosgradoAsignacionesHorarios with id_posgrado_asignacion_horario ${id_posgrado_asignacion_horario} not found`);
    }

    return entity;
  }

  async update(id_posgrado_asignacion_horario: number, updateDto: UpdatePosgradoAsignacionesHorariosDto): Promise<PosgradoAsignacionesHorarios> {
    const entity = await this.findOne(id_posgrado_asignacion_horario);
    Object.assign(entity, updateDto);
    return await this.posgradoAsignacionesHorariosRepository.save(entity);
  }

  async remove(id_posgrado_asignacion_horario: number): Promise<void> {
    const entity = await this.findOne(id_posgrado_asignacion_horario);
    await this.posgradoAsignacionesHorariosRepository.remove(entity);
  }
}