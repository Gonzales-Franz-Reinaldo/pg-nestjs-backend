import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateFacultadesEdificiosDto } from './dto/create-facultades_edificios.dto';
import { UpdateFacultadesEdificiosDto } from './dto/update-facultades_edificios.dto';
import { FacultadesEdificios } from './entities/facultades_edificios.entity';

@Injectable()
export class FacultadesEdificiosService {
  constructor(
    @InjectRepository(FacultadesEdificios)
    private readonly facultadesEdificiosRepository: Repository<FacultadesEdificios>,
  ) {}

  async create(createDto: CreateFacultadesEdificiosDto): Promise<FacultadesEdificios> {
    const entity = this.facultadesEdificiosRepository.create(createDto);
    return await this.facultadesEdificiosRepository.save(entity);
  }

  async findAll(): Promise<FacultadesEdificios[]> {
    return await this.facultadesEdificiosRepository.find();
  }

  async findOne(id_facultad_edificio: number): Promise<FacultadesEdificios> {
    const entity = await this.facultadesEdificiosRepository.findOne({
      where: { id_facultad_edificio } as any,
    });

    if (!entity) {
      throw new NotFoundException(`FacultadesEdificios with id_facultad_edificio ${id_facultad_edificio} not found`);
    }

    return entity;
  }

  async update(id_facultad_edificio: number, updateDto: UpdateFacultadesEdificiosDto): Promise<FacultadesEdificios> {
    const entity = await this.findOne(id_facultad_edificio);
    Object.assign(entity, updateDto);
    return await this.facultadesEdificiosRepository.save(entity);
  }

  async remove(id_facultad_edificio: number): Promise<void> {
    const entity = await this.findOne(id_facultad_edificio);
    await this.facultadesEdificiosRepository.remove(entity);
  }
}