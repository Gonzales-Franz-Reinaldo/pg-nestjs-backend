import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCarrerasNivelesAcademicosDto } from './dto/create-carreras_niveles_academicos.dto';
import { UpdateCarrerasNivelesAcademicosDto } from './dto/update-carreras_niveles_academicos.dto';
import { CarrerasNivelesAcademicos } from './entities/carreras_niveles_academicos.entity';

@Injectable()
export class CarrerasNivelesAcademicosService {
  constructor(
    @InjectRepository(CarrerasNivelesAcademicos)
    private readonly carrerasNivelesAcademicosRepository: Repository<CarrerasNivelesAcademicos>,
  ) {}

  async create(createDto: CreateCarrerasNivelesAcademicosDto): Promise<CarrerasNivelesAcademicos> {
    const entity = this.carrerasNivelesAcademicosRepository.create(createDto);
    return await this.carrerasNivelesAcademicosRepository.save(entity);
  }

  async findAll(): Promise<CarrerasNivelesAcademicos[]> {
    return await this.carrerasNivelesAcademicosRepository.find();
  }

  async findOne(id_carrera_nivel_academico: number): Promise<CarrerasNivelesAcademicos> {
    const entity = await this.carrerasNivelesAcademicosRepository.findOne({
      where: { id_carrera_nivel_academico } as any,
    });

    if (!entity) {
      throw new NotFoundException(`CarrerasNivelesAcademicos with id_carrera_nivel_academico ${id_carrera_nivel_academico} not found`);
    }

    return entity;
  }

  async update(id_carrera_nivel_academico: number, updateDto: UpdateCarrerasNivelesAcademicosDto): Promise<CarrerasNivelesAcademicos> {
    const entity = await this.findOne(id_carrera_nivel_academico);
    Object.assign(entity, updateDto);
    return await this.carrerasNivelesAcademicosRepository.save(entity);
  }

  async remove(id_carrera_nivel_academico: number): Promise<void> {
    const entity = await this.findOne(id_carrera_nivel_academico);
    await this.carrerasNivelesAcademicosRepository.remove(entity);
  }
}