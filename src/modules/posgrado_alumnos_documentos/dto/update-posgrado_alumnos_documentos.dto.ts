import { PartialType } from '@nestjs/mapped-types';
import { CreatePosgradoAlumnosDocumentosDto } from './create-posgrado_alumnos_documentos.dto';

export class UpdatePosgradoAlumnosDocumentosDto extends PartialType(CreatePosgradoAlumnosDocumentosDto) {}