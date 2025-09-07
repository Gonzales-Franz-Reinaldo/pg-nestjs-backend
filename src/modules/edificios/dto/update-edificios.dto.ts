import { PartialType } from '@nestjs/mapped-types';
import { CreateEdificiosDto } from './create-edificios.dto';

export class UpdateEdificiosDto extends PartialType(CreateEdificiosDto) {}