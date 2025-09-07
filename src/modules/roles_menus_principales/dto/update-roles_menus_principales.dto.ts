import { PartialType } from '@nestjs/mapped-types';
import { CreateRolesMenusPrincipalesDto } from './create-roles_menus_principales.dto';

export class UpdateRolesMenusPrincipalesDto extends PartialType(CreateRolesMenusPrincipalesDto) {}