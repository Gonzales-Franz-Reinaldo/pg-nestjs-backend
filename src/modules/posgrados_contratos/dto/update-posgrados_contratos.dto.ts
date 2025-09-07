import { PartialType } from '@nestjs/mapped-types';
import { CreatePosgradosContratosDto } from './create-posgrados_contratos.dto';

export class UpdatePosgradosContratosDto extends PartialType(CreatePosgradosContratosDto) {}