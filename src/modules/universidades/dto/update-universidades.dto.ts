import { PartialType } from '@nestjs/mapped-types';
import { CreateUniversidadesDto } from './create-universidades.dto';

export class UpdateUniversidadesDto extends PartialType(CreateUniversidadesDto) {}