import { PartialType } from '@nestjs/mapped-types';
import { CreatePersonasFacultadesAdministradoresDto } from './create-personas_facultades_administradores.dto';

export class UpdatePersonasFacultadesAdministradoresDto extends PartialType(CreatePersonasFacultadesAdministradoresDto) {}