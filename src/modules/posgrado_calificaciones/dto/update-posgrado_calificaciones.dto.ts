import { PartialType } from '@nestjs/mapped-types';
import { CreatePosgradoCalificacionesDto } from './create-posgrado_calificaciones.dto';

export class UpdatePosgradoCalificacionesDto extends PartialType(CreatePosgradoCalificacionesDto) {}