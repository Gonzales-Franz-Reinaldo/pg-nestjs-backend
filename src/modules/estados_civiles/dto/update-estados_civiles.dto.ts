import { PartialType } from '@nestjs/mapped-types';
import { CreateEstadosCivilesDto } from './create-estados_civiles.dto';

export class UpdateEstadosCivilesDto extends PartialType(CreateEstadosCivilesDto) {}