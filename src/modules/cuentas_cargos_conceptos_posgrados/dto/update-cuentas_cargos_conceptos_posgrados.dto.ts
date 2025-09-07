import { PartialType } from '@nestjs/mapped-types';
import { CreateCuentasCargosConceptosPosgradosDto } from './create-cuentas_cargos_conceptos_posgrados.dto';

export class UpdateCuentasCargosConceptosPosgradosDto extends PartialType(CreateCuentasCargosConceptosPosgradosDto) {}