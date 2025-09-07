import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePosgradoMateriasDto } from './dto/create-posgrado_materias.dto';
import { UpdatePosgradoMateriasDto } from './dto/update-posgrado_materias.dto';
import { PosgradoMaterias } from './entities/posgrado_materias.entity';

@Injectable()
export class PosgradoMateriasService {
  constructor(
    @InjectRepository(PosgradoMaterias)
    private readonly posgradoMateriasRepository: Repository<PosgradoMaterias>,
  ) {}

  async create(createDto: CreatePosgradoMateriasDto): Promise<PosgradoMaterias> {
    const entity = this.posgradoMateriasRepository.create(createDto);
    return await this.posgradoMateriasRepository.save(entity);
  }

  async findAll(): Promise<PosgradoMaterias[]> {
    return await this.posgradoMateriasRepository.find();
  }

  async findOne(id_posgrado_materia: number): Promise<PosgradoMaterias> {
    const entity = await this.posgradoMateriasRepository.findOne({
      where: { id_posgrado_materia } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PosgradoMaterias with id_posgrado_materia ${id_posgrado_materia} not found`);
    }

    return entity;
  }

  async update(id_posgrado_materia: number, updateDto: UpdatePosgradoMateriasDto): Promise<PosgradoMaterias> {
    const entity = await this.findOne(id_posgrado_materia);
    Object.assign(entity, updateDto);
    return await this.posgradoMateriasRepository.save(entity);
  }

  async remove(id_posgrado_materia: number): Promise<void> {
    const entity = await this.findOne(id_posgrado_materia);
    await this.posgradoMateriasRepository.remove(entity);
  }
}