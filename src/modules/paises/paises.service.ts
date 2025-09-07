import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePaisesDto } from './dto/create-paises.dto';
import { UpdatePaisesDto } from './dto/update-paises.dto';
import { Paises } from './entities/paises.entity';

@Injectable()
export class PaisesService {
  constructor(
    @InjectRepository(Paises)
    private readonly paisesRepository: Repository<Paises>,
  ) {}

  async create(createDto: CreatePaisesDto): Promise<Paises> {
    const entity = this.paisesRepository.create(createDto);
    return await this.paisesRepository.save(entity);
  }

  async findAll(): Promise<Paises[]> {
    return await this.paisesRepository.find();
  }

  async findOne(id_pais: number): Promise<Paises> {
    const entity = await this.paisesRepository.findOne({
      where: { id_pais } as any,
    });

    if (!entity) {
      throw new NotFoundException(`Paises with id_pais ${id_pais} not found`);
    }

    return entity;
  }

  async update(id_pais: number, updateDto: UpdatePaisesDto): Promise<Paises> {
    const entity = await this.findOne(id_pais);
    Object.assign(entity, updateDto);
    return await this.paisesRepository.save(entity);
  }

  async remove(id_pais: number): Promise<void> {
    const entity = await this.findOne(id_pais);
    await this.paisesRepository.remove(entity);
  }
}