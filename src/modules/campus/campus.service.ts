import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCampusDto } from './dto/create-campus.dto';
import { UpdateCampusDto } from './dto/update-campus.dto';
import { Campus } from './entities/campus.entity';

@Injectable()
export class CampusService {
  constructor(
    @InjectRepository(Campus)
    private readonly campusRepository: Repository<Campus>,
  ) {}

  async create(createDto: CreateCampusDto): Promise<Campus> {
    const entity = this.campusRepository.create(createDto);
    return await this.campusRepository.save(entity);
  }

  async findAll(): Promise<Campus[]> {
    return await this.campusRepository.find();
  }

  async findOne(id_campus: number): Promise<Campus> {
    const entity = await this.campusRepository.findOne({
      where: { id_campus } as any,
    });

    if (!entity) {
      throw new NotFoundException(`Campus with id_campus ${id_campus} not found`);
    }

    return entity;
  }

  async update(id_campus: number, updateDto: UpdateCampusDto): Promise<Campus> {
    const entity = await this.findOne(id_campus);
    Object.assign(entity, updateDto);
    return await this.campusRepository.save(entity);
  }

  async remove(id_campus: number): Promise<void> {
    const entity = await this.findOne(id_campus);
    await this.campusRepository.remove(entity);
  }
}