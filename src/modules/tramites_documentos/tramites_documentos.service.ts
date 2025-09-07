import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTramitesDocumentosDto } from './dto/create-tramites_documentos.dto';
import { UpdateTramitesDocumentosDto } from './dto/update-tramites_documentos.dto';
import { TramitesDocumentos } from './entities/tramites_documentos.entity';

@Injectable()
export class TramitesDocumentosService {
  constructor(
    @InjectRepository(TramitesDocumentos)
    private readonly tramitesDocumentosRepository: Repository<TramitesDocumentos>,
  ) {}

  async create(createDto: CreateTramitesDocumentosDto): Promise<TramitesDocumentos> {
    const entity = this.tramitesDocumentosRepository.create(createDto);
    return await this.tramitesDocumentosRepository.save(entity);
  }

  async findAll(): Promise<TramitesDocumentos[]> {
    return await this.tramitesDocumentosRepository.find();
  }

  async findOne(id_tramite_documento: number): Promise<TramitesDocumentos> {
    const entity = await this.tramitesDocumentosRepository.findOne({
      where: { id_tramite_documento } as any,
    });

    if (!entity) {
      throw new NotFoundException(`TramitesDocumentos with id_tramite_documento ${id_tramite_documento} not found`);
    }

    return entity;
  }

  async update(id_tramite_documento: number, updateDto: UpdateTramitesDocumentosDto): Promise<TramitesDocumentos> {
    const entity = await this.findOne(id_tramite_documento);
    Object.assign(entity, updateDto);
    return await this.tramitesDocumentosRepository.save(entity);
  }

  async remove(id_tramite_documento: number): Promise<void> {
    const entity = await this.findOne(id_tramite_documento);
    await this.tramitesDocumentosRepository.remove(entity);
  }
}