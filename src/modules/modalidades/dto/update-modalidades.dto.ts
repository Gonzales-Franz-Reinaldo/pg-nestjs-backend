import { PartialType } from '@nestjs/mapped-types';
import { CreateModalidadesDto } from './create-modalidades.dto';

export class UpdateModalidadesDto extends PartialType(CreateModalidadesDto) {}