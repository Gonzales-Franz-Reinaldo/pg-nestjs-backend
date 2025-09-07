import { PartialType } from '@nestjs/mapped-types';
import { CreateGestionesPeriodosDto } from './create-gestiones_periodos.dto';

export class UpdateGestionesPeriodosDto extends PartialType(CreateGestionesPeriodosDto) {}