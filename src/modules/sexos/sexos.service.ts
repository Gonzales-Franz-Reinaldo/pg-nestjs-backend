import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateSexosDto } from './dto/create-sexos.dto';
import { UpdateSexosDto } from './dto/update-sexos.dto';
import { Sexos } from './entities/sexos.entity';

@Injectable()
export class SexosService {
  constructor(
    @InjectRepository(Sexos)
    private readonly sexosRepository: Repository<Sexos>,
  ) {}

  async create(createDto: CreateSexosDto): Promise<Sexos> {
    const entity = this.sexosRepository.create(createDto);
    return await this.sexosRepository.save(entity);
  }

  async findAll(): Promise<Sexos[]> {
    return await this.sexosRepository.find();
  }

  async findOne(id_sexo: number): Promise<Sexos> {
    const entity = await this.sexosRepository.findOne({
      where: { id_sexo } as any,
    });

    if (!entity) {
      throw new NotFoundException(`Sexos with id_sexo ${id_sexo} not found`);
    }

    return entity;
  }

  async update(id_sexo: number, updateDto: UpdateSexosDto): Promise<Sexos> {
    const entity = await this.findOne(id_sexo);
    Object.assign(entity, updateDto);
    return await this.sexosRepository.save(entity);
  }

  async remove(id_sexo: number): Promise<void> {
    const entity = await this.findOne(id_sexo);
    await this.sexosRepository.remove(entity);
  }
}