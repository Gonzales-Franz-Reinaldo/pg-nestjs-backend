import { PartialType } from '@nestjs/mapped-types';
import { CreateBloquesDto } from './create-bloques.dto';

export class UpdateBloquesDto extends PartialType(CreateBloquesDto) {}