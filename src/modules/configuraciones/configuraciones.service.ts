import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateConfiguracionesDto } from './dto/create-configuraciones.dto';
import { UpdateConfiguracionesDto } from './dto/update-configuraciones.dto';
import { Configuraciones } from './entities/configuraciones.entity';

@Injectable()
export class ConfiguracionesService {
  constructor(
    @InjectRepository(Configuraciones)
    private readonly configuracionesRepository: Repository<Configuraciones>,
  ) {}

  async create(createDto: CreateConfiguracionesDto): Promise<Configuraciones> {
    const entity = this.configuracionesRepository.create(createDto);
    return await this.configuracionesRepository.save(entity);
  }

  async findAll(): Promise<Configuraciones[]> {
    return await this.configuracionesRepository.find();
  }

  async findOne(id_configuracion: number): Promise<Configuraciones> {
    const entity = await this.configuracionesRepository.findOne({
      where: { id_configuracion } as any,
    });

    if (!entity) {
      throw new NotFoundException(`Configuraciones with id_configuracion ${id_configuracion} not found`);
    }

    return entity;
  }

  async update(id_configuracion: number, updateDto: UpdateConfiguracionesDto): Promise<Configuraciones> {
    const entity = await this.findOne(id_configuracion);
    Object.assign(entity, updateDto);
    return await this.configuracionesRepository.save(entity);
  }

  async remove(id_configuracion: number): Promise<void> {
    const entity = await this.findOne(id_configuracion);
    await this.configuracionesRepository.remove(entity);
  }
}