import { PartialType } from '@nestjs/mapped-types';
import { CreatePersonasDirectoresPosgradosDto } from './create-personas_directores_posgrados.dto';

export class UpdatePersonasDirectoresPosgradosDto extends PartialType(CreatePersonasDirectoresPosgradosDto) {}