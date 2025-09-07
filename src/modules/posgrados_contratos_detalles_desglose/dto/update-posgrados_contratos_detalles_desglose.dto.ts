import { PartialType } from '@nestjs/mapped-types';
import { CreatePosgradosContratosDetallesDesgloseDto } from './create-posgrados_contratos_detalles_desglose.dto';

export class UpdatePosgradosContratosDetallesDesgloseDto extends PartialType(CreatePosgradosContratosDetallesDesgloseDto) {}