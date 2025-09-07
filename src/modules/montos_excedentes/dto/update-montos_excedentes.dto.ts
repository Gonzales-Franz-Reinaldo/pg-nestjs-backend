import { PartialType } from '@nestjs/mapped-types';
import { CreateMontosExcedentesDto } from './create-montos_excedentes.dto';

export class UpdateMontosExcedentesDto extends PartialType(CreateMontosExcedentesDto) {}