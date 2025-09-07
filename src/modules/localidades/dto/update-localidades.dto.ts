import { PartialType } from '@nestjs/mapped-types';
import { CreateLocalidadesDto } from './create-localidades.dto';

export class UpdateLocalidadesDto extends PartialType(CreateLocalidadesDto) {}