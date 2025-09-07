import { PartialType } from '@nestjs/mapped-types';
import { CreateTiposAmbientesDto } from './create-tipos_ambientes.dto';

export class UpdateTiposAmbientesDto extends PartialType(CreateTiposAmbientesDto) {}