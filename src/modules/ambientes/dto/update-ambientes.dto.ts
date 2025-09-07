import { PartialType } from '@nestjs/mapped-types';
import { CreateAmbientesDto } from './create-ambientes.dto';

export class UpdateAmbientesDto extends PartialType(CreateAmbientesDto) {}