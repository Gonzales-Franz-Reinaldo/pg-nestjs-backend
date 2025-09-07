import { PartialType } from '@nestjs/mapped-types';
import { CreateMenusPrincipalesDto } from './create-menus_principales.dto';

export class UpdateMenusPrincipalesDto extends PartialType(CreateMenusPrincipalesDto) {}