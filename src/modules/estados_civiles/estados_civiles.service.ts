import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateEstadosCivilesDto } from './dto/create-estados_civiles.dto';
import { UpdateEstadosCivilesDto } from './dto/update-estados_civiles.dto';
import { EstadosCiviles } from './entities/estados_civiles.entity';

@Injectable()
export class EstadosCivilesService {
  constructor(
    @InjectRepository(EstadosCiviles)
    private readonly estadosCivilesRepository: Repository<EstadosCiviles>,
  ) {}

  async create(createDto: CreateEstadosCivilesDto): Promise<EstadosCiviles> {
    const entity = this.estadosCivilesRepository.create(createDto);
    return await this.estadosCivilesRepository.save(entity);
  }

  async findAll(): Promise<EstadosCiviles[]> {
    return await this.estadosCivilesRepository.find();
  }

  async findOne(id_estado_civil: number): Promise<EstadosCiviles> {
    const entity = await this.estadosCivilesRepository.findOne({
      where: { id_estado_civil } as any,
    });

    if (!entity) {
      throw new NotFoundException(`EstadosCiviles with id_estado_civil ${id_estado_civil} not found`);
    }

    return entity;
  }

  async update(id_estado_civil: number, updateDto: UpdateEstadosCivilesDto): Promise<EstadosCiviles> {
    const entity = await this.findOne(id_estado_civil);
    Object.assign(entity, updateDto);
    return await this.estadosCivilesRepository.save(entity);
  }

  async remove(id_estado_civil: number): Promise<void> {
    const entity = await this.findOne(id_estado_civil);
    await this.estadosCivilesRepository.remove(entity);
  }
}