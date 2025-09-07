import { PartialType } from '@nestjs/mapped-types';
import { CreateTiposPersonasDto } from './create-tipos_personas.dto';

export class UpdateTiposPersonasDto extends PartialType(CreateTiposPersonasDto) {}