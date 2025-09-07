import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateGruposSanguineosDto } from './dto/create-grupos_sanguineos.dto';
import { UpdateGruposSanguineosDto } from './dto/update-grupos_sanguineos.dto';
import { GruposSanguineos } from './entities/grupos_sanguineos.entity';

@Injectable()
export class GruposSanguineosService {
  constructor(
    @InjectRepository(GruposSanguineos)
    private readonly gruposSanguineosRepository: Repository<GruposSanguineos>,
  ) {}

  async create(createDto: CreateGruposSanguineosDto): Promise<GruposSanguineos> {
    const entity = this.gruposSanguineosRepository.create(createDto);
    return await this.gruposSanguineosRepository.save(entity);
  }

  async findAll(): Promise<GruposSanguineos[]> {
    return await this.gruposSanguineosRepository.find();
  }

  async findOne(id_grupo_sanguineo: number): Promise<GruposSanguineos> {
    const entity = await this.gruposSanguineosRepository.findOne({
      where: { id_grupo_sanguineo } as any,
    });

    if (!entity) {
      throw new NotFoundException(`GruposSanguineos with id_grupo_sanguineo ${id_grupo_sanguineo} not found`);
    }

    return entity;
  }

  async update(id_grupo_sanguineo: number, updateDto: UpdateGruposSanguineosDto): Promise<GruposSanguineos> {
    const entity = await this.findOne(id_grupo_sanguineo);
    Object.assign(entity, updateDto);
    return await this.gruposSanguineosRepository.save(entity);
  }

  async remove(id_grupo_sanguineo: number): Promise<void> {
    const entity = await this.findOne(id_grupo_sanguineo);
    await this.gruposSanguineosRepository.remove(entity);
  }
}