import { PartialType } from '@nestjs/mapped-types';
import { CreatePosgradosProgramasDto } from './create-posgrados_programas.dto';

export class UpdatePosgradosProgramasDto extends PartialType(CreatePosgradosProgramasDto) {}