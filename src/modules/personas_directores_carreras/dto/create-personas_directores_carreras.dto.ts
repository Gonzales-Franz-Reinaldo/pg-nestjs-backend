import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreatePersonasDirectoresCarrerasDto {
  @IsNotEmpty()
  @IsNumber()
  id_carrera: number;

  @IsNotEmpty()
  @IsNumber()
  id_persona: number;

  @IsOptional()
  @IsDateString()
  fecha_inicio?: Date;

  @IsOptional()
  @IsDateString()
  fecha_fin?: Date;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  resolucion?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  firma_digital?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  observacion?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}