import { PartialType } from '@nestjs/mapped-types';
import { CreatePosgradoMateriasDto } from './create-posgrado_materias.dto';

export class UpdatePosgradoMateriasDto extends PartialType(CreatePosgradoMateriasDto) {}