import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateModalidadesDto } from './dto/create-modalidades.dto';
import { UpdateModalidadesDto } from './dto/update-modalidades.dto';
import { Modalidades } from './entities/modalidades.entity';

@Injectable()
export class ModalidadesService {
  constructor(
    @InjectRepository(Modalidades)
    private readonly modalidadesRepository: Repository<Modalidades>,
  ) {}

  async create(createDto: CreateModalidadesDto): Promise<Modalidades> {
    const entity = this.modalidadesRepository.create(createDto);
    return await this.modalidadesRepository.save(entity);
  }

  async findAll(): Promise<Modalidades[]> {
    return await this.modalidadesRepository.find();
  }

  async findOne(id_modalidad: number): Promise<Modalidades> {
    const entity = await this.modalidadesRepository.findOne({
      where: { id_modalidad } as any,
    });

    if (!entity) {
      throw new NotFoundException(`Modalidades with id_modalidad ${id_modalidad} not found`);
    }

    return entity;
  }

  async update(id_modalidad: number, updateDto: UpdateModalidadesDto): Promise<Modalidades> {
    const entity = await this.findOne(id_modalidad);
    Object.assign(entity, updateDto);
    return await this.modalidadesRepository.save(entity);
  }

  async remove(id_modalidad: number): Promise<void> {
    const entity = await this.findOne(id_modalidad);
    await this.modalidadesRepository.remove(entity);
  }
}