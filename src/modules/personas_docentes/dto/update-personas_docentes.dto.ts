import { PartialType } from '@nestjs/mapped-types';
import { CreatePersonasDocentesDto } from './create-personas_docentes.dto';

export class UpdatePersonasDocentesDto extends PartialType(CreatePersonasDocentesDto) {}