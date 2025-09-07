import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreatePosgradosContratosDto {
  @IsNotEmpty()
  @IsNumber()
  id_cuenta_cargo_posgrado: number;

  @IsNotEmpty()
  @IsNumber()
  id_persona_alumno_posgrado: number;

  @IsOptional()
  @IsNumber()
  numero_cuotas?: number;

  @IsNotEmpty()
  @IsNumber()
  id_persona_director_posgrado: number;

  @IsNotEmpty()
  @IsNumber()
  id_persona_facultad_administrador: number;

  @IsNotEmpty()
  @IsNumber()
  id_persona_decano: number;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}