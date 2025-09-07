import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateNivelesAcademicosDto } from './dto/create-niveles_academicos.dto';
import { UpdateNivelesAcademicosDto } from './dto/update-niveles_academicos.dto';
import { NivelesAcademicos } from './entities/niveles_academicos.entity';

@Injectable()
export class NivelesAcademicosService {
  constructor(
    @InjectRepository(NivelesAcademicos)
    private readonly nivelesAcademicosRepository: Repository<NivelesAcademicos>,
  ) {}

  async create(createDto: CreateNivelesAcademicosDto): Promise<NivelesAcademicos> {
    const entity = this.nivelesAcademicosRepository.create(createDto);
    return await this.nivelesAcademicosRepository.save(entity);
  }

  async findAll(): Promise<NivelesAcademicos[]> {
    return await this.nivelesAcademicosRepository.find();
  }

  async findOne(id_nivel_academico: number): Promise<NivelesAcademicos> {
    const entity = await this.nivelesAcademicosRepository.findOne({
      where: { id_nivel_academico } as any,
    });

    if (!entity) {
      throw new NotFoundException(`NivelesAcademicos with id_nivel_academico ${id_nivel_academico} not found`);
    }

    return entity;
  }

  async update(id_nivel_academico: number, updateDto: UpdateNivelesAcademicosDto): Promise<NivelesAcademicos> {
    const entity = await this.findOne(id_nivel_academico);
    Object.assign(entity, updateDto);
    return await this.nivelesAcademicosRepository.save(entity);
  }

  async remove(id_nivel_academico: number): Promise<void> {
    const entity = await this.findOne(id_nivel_academico);
    await this.nivelesAcademicosRepository.remove(entity);
  }
}