import { PartialType } from '@nestjs/mapped-types';
import { CreatePosgradosTransaccionesDto } from './create-posgrados_transacciones.dto';

export class UpdatePosgradosTransaccionesDto extends PartialType(CreatePosgradosTransaccionesDto) {}