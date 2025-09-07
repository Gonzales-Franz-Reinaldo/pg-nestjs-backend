import { PartialType } from '@nestjs/mapped-types';
import { CreateDiasDto } from './create-dias.dto';

export class UpdateDiasDto extends PartialType(CreateDiasDto) {}