import { PartialType } from '@nestjs/mapped-types';
import { CreatePosgradoAsignacionesHorariosDto } from './create-posgrado_asignaciones_horarios.dto';

export class UpdatePosgradoAsignacionesHorariosDto extends PartialType(CreatePosgradoAsignacionesHorariosDto) {}