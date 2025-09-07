import { PartialType } from '@nestjs/mapped-types';
import { CreateFacultadesDto } from './create-facultades.dto';

export class UpdateFacultadesDto extends PartialType(CreateFacultadesDto) {}