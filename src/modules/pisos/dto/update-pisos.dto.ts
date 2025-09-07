import { PartialType } from '@nestjs/mapped-types';
import { CreatePisosDto } from './create-pisos.dto';

export class UpdatePisosDto extends PartialType(CreatePisosDto) {}