import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateHorasClasesDto } from './dto/create-horas_clases.dto';
import { UpdateHorasClasesDto } from './dto/update-horas_clases.dto';
import { HorasClases } from './entities/horas_clases.entity';

@Injectable()
export class HorasClasesService {
  constructor(
    @InjectRepository(HorasClases)
    private readonly horasClasesRepository: Repository<HorasClases>,
  ) {}

  async create(createDto: CreateHorasClasesDto): Promise<HorasClases> {
    const entity = this.horasClasesRepository.create(createDto);
    return await this.horasClasesRepository.save(entity);
  }

  async findAll(): Promise<HorasClases[]> {
    return await this.horasClasesRepository.find();
  }

  async findOne(id_hora_clase: number): Promise<HorasClases> {
    const entity = await this.horasClasesRepository.findOne({
      where: { id_hora_clase } as any,
    });

    if (!entity) {
      throw new NotFoundException(`HorasClases with id_hora_clase ${id_hora_clase} not found`);
    }

    return entity;
  }

  async update(id_hora_clase: number, updateDto: UpdateHorasClasesDto): Promise<HorasClases> {
    const entity = await this.findOne(id_hora_clase);
    Object.assign(entity, updateDto);
    return await this.horasClasesRepository.save(entity);
  }

  async remove(id_hora_clase: number): Promise<void> {
    const entity = await this.findOne(id_hora_clase);
    await this.horasClasesRepository.remove(entity);
  }
}