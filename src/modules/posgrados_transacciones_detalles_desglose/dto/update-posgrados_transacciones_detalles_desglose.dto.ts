import { PartialType } from '@nestjs/mapped-types';
import { CreatePosgradosTransaccionesDetallesDesgloseDto } from './create-posgrados_transacciones_detalles_desglose.dto';

export class UpdatePosgradosTransaccionesDetallesDesgloseDto extends PartialType(CreatePosgradosTransaccionesDetallesDesgloseDto) {}