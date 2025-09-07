import { PartialType } from '@nestjs/mapped-types';
import { CreatePersonasDto } from './create-personas.dto';

export class UpdatePersonasDto extends PartialType(CreatePersonasDto) {}