import { PartialType } from '@nestjs/mapped-types';
import { CreatePersonasDecanosDto } from './create-personas_decanos.dto';

export class UpdatePersonasDecanosDto extends PartialType(CreatePersonasDecanosDto) {}