import { PartialType } from '@nestjs/mapped-types';
import { CreateConfiguracionesDto } from './create-configuraciones.dto';

export class UpdateConfiguracionesDto extends PartialType(CreateConfiguracionesDto) {}