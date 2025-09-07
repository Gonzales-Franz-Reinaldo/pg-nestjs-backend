import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreatePosgradoAlumnosDocumentosDto {
  @IsNotEmpty()
  @IsNumber()
  id_persona_alumno_posgrado: number;

  @IsNotEmpty()
  @IsNumber()
  id_nivel_academico_tramite_documento: number;

  @IsOptional()
  @IsDateString()
  fecha_subida?: Date;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  archivo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  verificado?: string;

  @IsOptional()
  @IsDateString()
  fecha_verificacion?: Date;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}