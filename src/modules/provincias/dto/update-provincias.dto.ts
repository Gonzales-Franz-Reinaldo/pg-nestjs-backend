import { PartialType } from '@nestjs/mapped-types';
import { CreateProvinciasDto } from './create-provincias.dto';

export class UpdateProvinciasDto extends PartialType(CreateProvinciasDto) {}