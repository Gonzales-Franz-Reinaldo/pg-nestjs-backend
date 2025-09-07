import { PartialType } from '@nestjs/mapped-types';
import { CreateExtractosBancariosDto } from './create-extractos_bancarios.dto';

export class UpdateExtractosBancariosDto extends PartialType(CreateExtractosBancariosDto) {}