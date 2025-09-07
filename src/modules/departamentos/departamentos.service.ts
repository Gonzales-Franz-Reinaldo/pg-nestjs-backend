import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateDepartamentosDto } from './dto/create-departamentos.dto';
import { UpdateDepartamentosDto } from './dto/update-departamentos.dto';
import { Departamentos } from './entities/departamentos.entity';

@Injectable()
export class DepartamentosService {
  constructor(
    @InjectRepository(Departamentos)
    private readonly departamentosRepository: Repository<Departamentos>,
  ) {}

  async create(createDto: CreateDepartamentosDto): Promise<Departamentos> {
    const entity = this.departamentosRepository.create(createDto);
    return await this.departamentosRepository.save(entity);
  }

  async findAll(): Promise<Departamentos[]> {
    return await this.departamentosRepository.find();
  }

  async findOne(id_departamento: number): Promise<Departamentos> {
    const entity = await this.departamentosRepository.findOne({
      where: { id_departamento } as any,
    });

    if (!entity) {
      throw new NotFoundException(`Departamentos with id_departamento ${id_departamento} not found`);
    }

    return entity;
  }

  async update(id_departamento: number, updateDto: UpdateDepartamentosDto): Promise<Departamentos> {
    const entity = await this.findOne(id_departamento);
    Object.assign(entity, updateDto);
    return await this.departamentosRepository.save(entity);
  }

  async remove(id_departamento: number): Promise<void> {
    const entity = await this.findOne(id_departamento);
    await this.departamentosRepository.remove(entity);
  }
}