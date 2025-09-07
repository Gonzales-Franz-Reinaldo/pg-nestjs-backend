import { PartialType } from '@nestjs/mapped-types';
import { CreateNivelesAcademicosDto } from './create-niveles_academicos.dto';

export class UpdateNivelesAcademicosDto extends PartialType(CreateNivelesAcademicosDto) {}