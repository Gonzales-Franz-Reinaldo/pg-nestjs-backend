import { PartialType } from '@nestjs/mapped-types';
import { CreateCarrerasDto } from './create-carreras.dto';

export class UpdateCarrerasDto extends PartialType(CreateCarrerasDto) {}