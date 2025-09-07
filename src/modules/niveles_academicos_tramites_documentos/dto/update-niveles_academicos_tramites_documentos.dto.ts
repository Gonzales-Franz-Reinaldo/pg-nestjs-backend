import { PartialType } from '@nestjs/mapped-types';
import { CreateNivelesAcademicosTramitesDocumentosDto } from './create-niveles_academicos_tramites_documentos.dto';

export class UpdateNivelesAcademicosTramitesDocumentosDto extends PartialType(CreateNivelesAcademicosTramitesDocumentosDto) {}