import { PartialType } from '@nestjs/mapped-types';
import { CreateHorasClasesDto } from './create-horas_clases.dto';

export class UpdateHorasClasesDto extends PartialType(CreateHorasClasesDto) {}