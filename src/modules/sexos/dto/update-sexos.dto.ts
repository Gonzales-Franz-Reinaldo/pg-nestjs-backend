import { PartialType } from '@nestjs/mapped-types';
import { CreateSexosDto } from './create-sexos.dto';

export class UpdateSexosDto extends PartialType(CreateSexosDto) {}