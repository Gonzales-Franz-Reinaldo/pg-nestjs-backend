import { PartialType } from '@nestjs/mapped-types';
import { CreatePersonasAlumnosDto } from './create-personas_alumnos.dto';

export class UpdatePersonasAlumnosDto extends PartialType(CreatePersonasAlumnosDto) {}