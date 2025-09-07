import { PartialType } from '@nestjs/mapped-types';
import { CreateMenusDto } from './create-menus.dto';

export class UpdateMenusDto extends PartialType(CreateMenusDto) {}