import { PartialType } from '@nestjs/mapped-types';
import { CreateCuentasConceptosDto } from './create-cuentas_conceptos.dto';

export class UpdateCuentasConceptosDto extends PartialType(CreateCuentasConceptosDto) {}