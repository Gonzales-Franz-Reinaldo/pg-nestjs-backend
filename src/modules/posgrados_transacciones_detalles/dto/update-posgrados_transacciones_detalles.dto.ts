import { PartialType } from '@nestjs/mapped-types';
import { CreatePosgradosTransaccionesDetallesDto } from './create-posgrados_transacciones_detalles.dto';

export class UpdatePosgradosTransaccionesDetallesDto extends PartialType(CreatePosgradosTransaccionesDetallesDto) {}