import { PartialType } from '@nestjs/mapped-types';
import { CreateCarrerasNivelesAcademicosDto } from './create-carreras_niveles_academicos.dto';

export class UpdateCarrerasNivelesAcademicosDto extends PartialType(CreateCarrerasNivelesAcademicosDto) {}