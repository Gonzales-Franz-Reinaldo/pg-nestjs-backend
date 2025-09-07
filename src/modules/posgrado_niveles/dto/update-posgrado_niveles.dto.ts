import { PartialType } from '@nestjs/mapped-types';
import { CreatePosgradoNivelesDto } from './create-posgrado_niveles.dto';

export class UpdatePosgradoNivelesDto extends PartialType(CreatePosgradoNivelesDto) {}