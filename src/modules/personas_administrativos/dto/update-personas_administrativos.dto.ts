import { PartialType } from '@nestjs/mapped-types';
import { CreatePersonasAdministrativosDto } from './create-personas_administrativos.dto';

export class UpdatePersonasAdministrativosDto extends PartialType(CreatePersonasAdministrativosDto) {}