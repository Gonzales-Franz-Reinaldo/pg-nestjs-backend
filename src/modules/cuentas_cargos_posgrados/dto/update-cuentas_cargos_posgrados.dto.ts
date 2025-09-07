import { PartialType } from '@nestjs/mapped-types';
import { CreateCuentasCargosPosgradosDto } from './create-cuentas_cargos_posgrados.dto';

export class UpdateCuentasCargosPosgradosDto extends PartialType(CreateCuentasCargosPosgradosDto) {}