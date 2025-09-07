import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePosgradoClasesVideosDto } from './dto/create-posgrado_clases_videos.dto';
import { UpdatePosgradoClasesVideosDto } from './dto/update-posgrado_clases_videos.dto';
import { PosgradoClasesVideos } from './entities/posgrado_clases_videos.entity';

@Injectable()
export class PosgradoClasesVideosService {
  constructor(
    @InjectRepository(PosgradoClasesVideos)
    private readonly posgradoClasesVideosRepository: Repository<PosgradoClasesVideos>,
  ) {}

  async create(createDto: CreatePosgradoClasesVideosDto): Promise<PosgradoClasesVideos> {
    const entity = this.posgradoClasesVideosRepository.create(createDto);
    return await this.posgradoClasesVideosRepository.save(entity);
  }

  async findAll(): Promise<PosgradoClasesVideos[]> {
    return await this.posgradoClasesVideosRepository.find();
  }

  async findOne(id_posgrado_clase_video: number): Promise<PosgradoClasesVideos> {
    const entity = await this.posgradoClasesVideosRepository.findOne({
      where: { id_posgrado_clase_video } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PosgradoClasesVideos with id_posgrado_clase_video ${id_posgrado_clase_video} not found`);
    }

    return entity;
  }

  async update(id_posgrado_clase_video: number, updateDto: UpdatePosgradoClasesVideosDto): Promise<PosgradoClasesVideos> {
    const entity = await this.findOne(id_posgrado_clase_video);
    Object.assign(entity, updateDto);
    return await this.posgradoClasesVideosRepository.save(entity);
  }

  async remove(id_posgrado_clase_video: number): Promise<void> {
    const entity = await this.findOne(id_posgrado_clase_video);
    await this.posgradoClasesVideosRepository.remove(entity);
  }
}