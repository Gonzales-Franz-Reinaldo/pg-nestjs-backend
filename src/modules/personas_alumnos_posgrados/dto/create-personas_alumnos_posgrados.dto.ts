import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreatePersonasAlumnosPosgradosDto {
  @IsNotEmpty()
  @IsNumber()
  id_persona: number;

  @IsNotEmpty()
  @IsNumber()
  id_posgrado_programa: number;

  @IsOptional()
  @IsDateString()
  fecha?: Date;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  inscrito?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}