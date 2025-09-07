import { PartialType } from '@nestjs/mapped-types';
import { CreateGruposSanguineosDto } from './create-grupos_sanguineos.dto';

export class UpdateGruposSanguineosDto extends PartialType(CreateGruposSanguineosDto) {}