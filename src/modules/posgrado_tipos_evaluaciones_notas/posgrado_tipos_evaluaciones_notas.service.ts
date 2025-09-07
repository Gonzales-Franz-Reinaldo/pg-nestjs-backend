import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePosgradoTiposEvaluacionesNotasDto } from './dto/create-posgrado_tipos_evaluaciones_notas.dto';
import { UpdatePosgradoTiposEvaluacionesNotasDto } from './dto/update-posgrado_tipos_evaluaciones_notas.dto';
import { PosgradoTiposEvaluacionesNotas } from './entities/posgrado_tipos_evaluaciones_notas.entity';

@Injectable()
export class PosgradoTiposEvaluacionesNotasService {
  constructor(
    @InjectRepository(PosgradoTiposEvaluacionesNotas)
    private readonly posgradoTiposEvaluacionesNotasRepository: Repository<PosgradoTiposEvaluacionesNotas>,
  ) {}

  async create(createDto: CreatePosgradoTiposEvaluacionesNotasDto): Promise<PosgradoTiposEvaluacionesNotas> {
    const entity = this.posgradoTiposEvaluacionesNotasRepository.create(createDto);
    return await this.posgradoTiposEvaluacionesNotasRepository.save(entity);
  }

  async findAll(): Promise<PosgradoTiposEvaluacionesNotas[]> {
    return await this.posgradoTiposEvaluacionesNotasRepository.find();
  }

  async findOne(id_posgrado_tipo_evaluacion_nota: number): Promise<PosgradoTiposEvaluacionesNotas> {
    const entity = await this.posgradoTiposEvaluacionesNotasRepository.findOne({
      where: { id_posgrado_tipo_evaluacion_nota } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PosgradoTiposEvaluacionesNotas with id_posgrado_tipo_evaluacion_nota ${id_posgrado_tipo_evaluacion_nota} not found`);
    }

    return entity;
  }

  async update(id_posgrado_tipo_evaluacion_nota: number, updateDto: UpdatePosgradoTiposEvaluacionesNotasDto): Promise<PosgradoTiposEvaluacionesNotas> {
    const entity = await this.findOne(id_posgrado_tipo_evaluacion_nota);
    Object.assign(entity, updateDto);
    return await this.posgradoTiposEvaluacionesNotasRepository.save(entity);
  }

  async remove(id_posgrado_tipo_evaluacion_nota: number): Promise<void> {
    const entity = await this.findOne(id_posgrado_tipo_evaluacion_nota);
    await this.posgradoTiposEvaluacionesNotasRepository.remove(entity);
  }
}