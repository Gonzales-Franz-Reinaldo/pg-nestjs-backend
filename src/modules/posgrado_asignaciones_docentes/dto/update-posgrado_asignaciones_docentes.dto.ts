import { PartialType } from '@nestjs/mapped-types';
import { CreatePosgradoAsignacionesDocentesDto } from './create-posgrado_asignaciones_docentes.dto';

export class UpdatePosgradoAsignacionesDocentesDto extends PartialType(CreatePosgradoAsignacionesDocentesDto) {}