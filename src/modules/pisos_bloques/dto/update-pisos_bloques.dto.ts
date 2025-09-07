import { PartialType } from '@nestjs/mapped-types';
import { CreatePisosBloquesDto } from './create-pisos_bloques.dto';

export class UpdatePisosBloquesDto extends PartialType(CreatePisosBloquesDto) {}