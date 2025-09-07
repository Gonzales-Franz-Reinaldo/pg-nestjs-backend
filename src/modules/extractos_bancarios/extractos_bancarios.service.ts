import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateExtractosBancariosDto } from './dto/create-extractos_bancarios.dto';
import { UpdateExtractosBancariosDto } from './dto/update-extractos_bancarios.dto';
import { ExtractosBancarios } from './entities/extractos_bancarios.entity';

@Injectable()
export class ExtractosBancariosService {
  constructor(
    @InjectRepository(ExtractosBancarios)
    private readonly extractosBancariosRepository: Repository<ExtractosBancarios>,
  ) {}

  async create(createDto: CreateExtractosBancariosDto): Promise<ExtractosBancarios> {
    const entity = this.extractosBancariosRepository.create(createDto);
    return await this.extractosBancariosRepository.save(entity);
  }

  async findAll(): Promise<ExtractosBancarios[]> {
    return await this.extractosBancariosRepository.find();
  }

  async findOne(id_extracto_bancario: number): Promise<ExtractosBancarios> {
    const entity = await this.extractosBancariosRepository.findOne({
      where: { id_extracto_bancario } as any,
    });

    if (!entity) {
      throw new NotFoundException(`ExtractosBancarios with id_extracto_bancario ${id_extracto_bancario} not found`);
    }

    return entity;
  }

  async update(id_extracto_bancario: number, updateDto: UpdateExtractosBancariosDto): Promise<ExtractosBancarios> {
    const entity = await this.findOne(id_extracto_bancario);
    Object.assign(entity, updateDto);
    return await this.extractosBancariosRepository.save(entity);
  }

  async remove(id_extracto_bancario: number): Promise<void> {
    const entity = await this.findOne(id_extracto_bancario);
    await this.extractosBancariosRepository.remove(entity);
  }
}