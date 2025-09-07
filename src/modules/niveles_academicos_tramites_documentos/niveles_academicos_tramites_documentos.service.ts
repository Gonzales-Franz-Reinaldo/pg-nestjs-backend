import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateNivelesAcademicosTramitesDocumentosDto } from './dto/create-niveles_academicos_tramites_documentos.dto';
import { UpdateNivelesAcademicosTramitesDocumentosDto } from './dto/update-niveles_academicos_tramites_documentos.dto';
import { NivelesAcademicosTramitesDocumentos } from './entities/niveles_academicos_tramites_documentos.entity';

@Injectable()
export class NivelesAcademicosTramitesDocumentosService {
  constructor(
    @InjectRepository(NivelesAcademicosTramitesDocumentos)
    private readonly nivelesAcademicosTramitesDocumentosRepository: Repository<NivelesAcademicosTramitesDocumentos>,
  ) {}

  async create(createDto: CreateNivelesAcademicosTramitesDocumentosDto): Promise<NivelesAcademicosTramitesDocumentos> {
    const entity = this.nivelesAcademicosTramitesDocumentosRepository.create(createDto);
    return await this.nivelesAcademicosTramitesDocumentosRepository.save(entity);
  }

  async findAll(): Promise<NivelesAcademicosTramitesDocumentos[]> {
    return await this.nivelesAcademicosTramitesDocumentosRepository.find();
  }

  async findOne(id_nivel_academico_tramite_documento: number): Promise<NivelesAcademicosTramitesDocumentos> {
    const entity = await this.nivelesAcademicosTramitesDocumentosRepository.findOne({
      where: { id_nivel_academico_tramite_documento } as any,
    });

    if (!entity) {
      throw new NotFoundException(`NivelesAcademicosTramitesDocumentos with id_nivel_academico_tramite_documento ${id_nivel_academico_tramite_documento} not found`);
    }

    return entity;
  }

  async update(id_nivel_academico_tramite_documento: number, updateDto: UpdateNivelesAcademicosTramitesDocumentosDto): Promise<NivelesAcademicosTramitesDocumentos> {
    const entity = await this.findOne(id_nivel_academico_tramite_documento);
    Object.assign(entity, updateDto);
    return await this.nivelesAcademicosTramitesDocumentosRepository.save(entity);
  }

  async remove(id_nivel_academico_tramite_documento: number): Promise<void> {
    const entity = await this.findOne(id_nivel_academico_tramite_documento);
    await this.nivelesAcademicosTramitesDocumentosRepository.remove(entity);
  }
}