import { PartialType } from '@nestjs/mapped-types';
import { CreateSedesDto } from './create-sedes.dto';

export class UpdateSedesDto extends PartialType(CreateSedesDto) {}