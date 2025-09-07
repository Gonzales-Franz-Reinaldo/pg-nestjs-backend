import { PartialType } from '@nestjs/mapped-types';
import { CreateFacultadesEdificiosDto } from './create-facultades_edificios.dto';

export class UpdateFacultadesEdificiosDto extends PartialType(CreateFacultadesEdificiosDto) {}