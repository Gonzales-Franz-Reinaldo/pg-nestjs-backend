import { PartialType } from '@nestjs/mapped-types';
import { CreatePersonasAlumnosPosgradosDto } from './create-personas_alumnos_posgrados.dto';

export class UpdatePersonasAlumnosPosgradosDto extends PartialType(CreatePersonasAlumnosPosgradosDto) {}