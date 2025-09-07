import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePosgradoNivelesDto } from './dto/create-posgrado_niveles.dto';
import { UpdatePosgradoNivelesDto } from './dto/update-posgrado_niveles.dto';
import { PosgradoNiveles } from './entities/posgrado_niveles.entity';

@Injectable()
export class PosgradoNivelesService {
  constructor(
    @InjectRepository(PosgradoNiveles)
    private readonly posgradoNivelesRepository: Repository<PosgradoNiveles>,
  ) {}

  async create(createDto: CreatePosgradoNivelesDto): Promise<PosgradoNiveles> {
    const entity = this.posgradoNivelesRepository.create(createDto);
    return await this.posgradoNivelesRepository.save(entity);
  }

  async findAll(): Promise<PosgradoNiveles[]> {
    return await this.posgradoNivelesRepository.find();
  }

  async findOne(id_posgrado_nivel: number): Promise<PosgradoNiveles> {
    const entity = await this.posgradoNivelesRepository.findOne({
      where: { id_posgrado_nivel } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PosgradoNiveles with id_posgrado_nivel ${id_posgrado_nivel} not found`);
    }

    return entity;
  }

  async update(id_posgrado_nivel: number, updateDto: UpdatePosgradoNivelesDto): Promise<PosgradoNiveles> {
    const entity = await this.findOne(id_posgrado_nivel);
    Object.assign(entity, updateDto);
    return await this.posgradoNivelesRepository.save(entity);
  }

  async remove(id_posgrado_nivel: number): Promise<void> {
    const entity = await this.findOne(id_posgrado_nivel);
    await this.posgradoNivelesRepository.remove(entity);
  }
}