import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePosgradoAlumnosDocumentosDto } from './dto/create-posgrado_alumnos_documentos.dto';
import { UpdatePosgradoAlumnosDocumentosDto } from './dto/update-posgrado_alumnos_documentos.dto';
import { PosgradoAlumnosDocumentos } from './entities/posgrado_alumnos_documentos.entity';

@Injectable()
export class PosgradoAlumnosDocumentosService {
  constructor(
    @InjectRepository(PosgradoAlumnosDocumentos)
    private readonly posgradoAlumnosDocumentosRepository: Repository<PosgradoAlumnosDocumentos>,
  ) {}

  async create(createDto: CreatePosgradoAlumnosDocumentosDto): Promise<PosgradoAlumnosDocumentos> {
    const entity = this.posgradoAlumnosDocumentosRepository.create(createDto);
    return await this.posgradoAlumnosDocumentosRepository.save(entity);
  }

  async findAll(): Promise<PosgradoAlumnosDocumentos[]> {
    return await this.posgradoAlumnosDocumentosRepository.find();
  }

  async findOne(id_posgrado_alumno_documento: number): Promise<PosgradoAlumnosDocumentos> {
    const entity = await this.posgradoAlumnosDocumentosRepository.findOne({
      where: { id_posgrado_alumno_documento } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PosgradoAlumnosDocumentos with id_posgrado_alumno_documento ${id_posgrado_alumno_documento} not found`);
    }

    return entity;
  }

  async update(id_posgrado_alumno_documento: number, updateDto: UpdatePosgradoAlumnosDocumentosDto): Promise<PosgradoAlumnosDocumentos> {
    const entity = await this.findOne(id_posgrado_alumno_documento);
    Object.assign(entity, updateDto);
    return await this.posgradoAlumnosDocumentosRepository.save(entity);
  }

  async remove(id_posgrado_alumno_documento: number): Promise<void> {
    const entity = await this.findOne(id_posgrado_alumno_documento);
    await this.posgradoAlumnosDocumentosRepository.remove(entity);
  }
}