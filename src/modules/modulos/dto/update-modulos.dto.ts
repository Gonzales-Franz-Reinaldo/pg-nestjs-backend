import { PartialType } from '@nestjs/mapped-types';
import { CreateModulosDto } from './create-modulos.dto';

export class UpdateModulosDto extends PartialType(CreateModulosDto) {}