import { PartialType } from '@nestjs/mapped-types';
import { CreatePersonasDirectoresCarrerasDto } from './create-personas_directores_carreras.dto';

export class UpdatePersonasDirectoresCarrerasDto extends PartialType(CreatePersonasDirectoresCarrerasDto) {}