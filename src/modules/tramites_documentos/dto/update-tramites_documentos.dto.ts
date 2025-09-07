import { PartialType } from '@nestjs/mapped-types';
import { CreateTramitesDocumentosDto } from './create-tramites_documentos.dto';

export class UpdateTramitesDocumentosDto extends PartialType(CreateTramitesDocumentosDto) {}