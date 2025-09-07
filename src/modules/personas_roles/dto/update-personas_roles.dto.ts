import { PartialType } from '@nestjs/mapped-types';
import { CreatePersonasRolesDto } from './create-personas_roles.dto';

export class UpdatePersonasRolesDto extends PartialType(CreatePersonasRolesDto) {}