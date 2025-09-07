import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTiposEvaluacionesNotasDto } from './dto/create-tipos_evaluaciones_notas.dto';
import { UpdateTiposEvaluacionesNotasDto } from './dto/update-tipos_evaluaciones_notas.dto';
import { TiposEvaluacionesNotas } from './entities/tipos_evaluaciones_notas.entity';

@Injectable()
export class TiposEvaluacionesNotasService {
  constructor(
    @InjectRepository(TiposEvaluacionesNotas)
    private readonly tiposEvaluacionesNotasRepository: Repository<TiposEvaluacionesNotas>,
  ) {}

  async create(createDto: CreateTiposEvaluacionesNotasDto): Promise<TiposEvaluacionesNotas> {
    const entity = this.tiposEvaluacionesNotasRepository.create(createDto);
    return await this.tiposEvaluacionesNotasRepository.save(entity);
  }

  async findAll(): Promise<TiposEvaluacionesNotas[]> {
    return await this.tiposEvaluacionesNotasRepository.find();
  }

  async findOne(id_tipo_evaluacion_nota: number): Promise<TiposEvaluacionesNotas> {
    const entity = await this.tiposEvaluacionesNotasRepository.findOne({
      where: { id_tipo_evaluacion_nota } as any,
    });

    if (!entity) {
      throw new NotFoundException(`TiposEvaluacionesNotas with id_tipo_evaluacion_nota ${id_tipo_evaluacion_nota} not found`);
    }

    return entity;
  }

  async update(id_tipo_evaluacion_nota: number, updateDto: UpdateTiposEvaluacionesNotasDto): Promise<TiposEvaluacionesNotas> {
    const entity = await this.findOne(id_tipo_evaluacion_nota);
    Object.assign(entity, updateDto);
    return await this.tiposEvaluacionesNotasRepository.save(entity);
  }

  async remove(id_tipo_evaluacion_nota: number): Promise<void> {
    const entity = await this.findOne(id_tipo_evaluacion_nota);
    await this.tiposEvaluacionesNotasRepository.remove(entity);
  }
}