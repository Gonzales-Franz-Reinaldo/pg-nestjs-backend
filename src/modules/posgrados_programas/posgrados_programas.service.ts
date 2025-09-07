import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePosgradosProgramasDto } from './dto/create-posgrados_programas.dto';
import { UpdatePosgradosProgramasDto } from './dto/update-posgrados_programas.dto';
import { PosgradosProgramas } from './entities/posgrados_programas.entity';

@Injectable()
export class PosgradosProgramasService {
  constructor(
    @InjectRepository(PosgradosProgramas)
    private readonly posgradosProgramasRepository: Repository<PosgradosProgramas>,
  ) {}

  async create(createDto: CreatePosgradosProgramasDto): Promise<PosgradosProgramas> {
    const entity = this.posgradosProgramasRepository.create(createDto);
    return await this.posgradosProgramasRepository.save(entity);
  }

  async findAll(): Promise<PosgradosProgramas[]> {
    return await this.posgradosProgramasRepository.find();
  }

  async findOne(id_posgrado_programa: number): Promise<PosgradosProgramas> {
    const entity = await this.posgradosProgramasRepository.findOne({
      where: { id_posgrado_programa } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PosgradosProgramas with id_posgrado_programa ${id_posgrado_programa} not found`);
    }

    return entity;
  }

  async update(id_posgrado_programa: number, updateDto: UpdatePosgradosProgramasDto): Promise<PosgradosProgramas> {
    const entity = await this.findOne(id_posgrado_programa);
    Object.assign(entity, updateDto);
    return await this.posgradosProgramasRepository.save(entity);
  }

  async remove(id_posgrado_programa: number): Promise<void> {
    const entity = await this.findOne(id_posgrado_programa);
    await this.posgradosProgramasRepository.remove(entity);
  }
}