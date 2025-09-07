import { PartialType } from '@nestjs/mapped-types';
import { CreateTiposEvaluacionesNotasDto } from './create-tipos_evaluaciones_notas.dto';

export class UpdateTiposEvaluacionesNotasDto extends PartialType(CreateTiposEvaluacionesNotasDto) {}