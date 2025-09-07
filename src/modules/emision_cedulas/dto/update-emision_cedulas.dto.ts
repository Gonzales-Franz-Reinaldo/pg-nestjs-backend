import { PartialType } from '@nestjs/mapped-types';
import { CreateEmisionCedulasDto } from './create-emision_cedulas.dto';

export class UpdateEmisionCedulasDto extends PartialType(CreateEmisionCedulasDto) {}