import { PartialType } from '@nestjs/mapped-types';
import { CreatePosgradosContratosDetallesDto } from './create-posgrados_contratos_detalles.dto';

export class UpdatePosgradosContratosDetallesDto extends PartialType(CreatePosgradosContratosDetallesDto) {}