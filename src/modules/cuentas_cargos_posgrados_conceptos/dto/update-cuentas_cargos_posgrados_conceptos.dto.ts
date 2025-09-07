import { PartialType } from '@nestjs/mapped-types';
import { CreateCuentasCargosPosgradosConceptosDto } from './create-cuentas_cargos_posgrados_conceptos.dto';

export class UpdateCuentasCargosPosgradosConceptosDto extends PartialType(CreateCuentasCargosPosgradosConceptosDto) {}