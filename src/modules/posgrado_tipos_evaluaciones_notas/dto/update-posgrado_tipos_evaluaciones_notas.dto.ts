import { PartialType } from '@nestjs/mapped-types';
import { CreatePosgradoTiposEvaluacionesNotasDto } from './create-posgrado_tipos_evaluaciones_notas.dto';

export class UpdatePosgradoTiposEvaluacionesNotasDto extends PartialType(CreatePosgradoTiposEvaluacionesNotasDto) {}