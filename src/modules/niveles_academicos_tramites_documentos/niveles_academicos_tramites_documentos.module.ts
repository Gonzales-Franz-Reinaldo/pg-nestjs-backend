import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NivelesAcademicosTramitesDocumentosController } from './niveles_academicos_tramites_documentos.controller';
import { NivelesAcademicosTramitesDocumentosService } from './niveles_academicos_tramites_documentos.service';
import { NivelesAcademicosTramitesDocumentos } from './entities/niveles_academicos_tramites_documentos.entity';

@Module({
  imports: [TypeOrmModule.forFeature([NivelesAcademicosTramitesDocumentos])],
  controllers: [NivelesAcademicosTramitesDocumentosController],
  providers: [NivelesAcademicosTramitesDocumentosService],
  exports: [NivelesAcademicosTramitesDocumentosService],
})
export class NivelesAcademicosTramitesDocumentosModule {}