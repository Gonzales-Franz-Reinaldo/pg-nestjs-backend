import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreatePosgradosProgramasDto {
  @IsNotEmpty()
  @IsNumber()
  id_nivel_academico: number;

  @IsNotEmpty()
  @IsNumber()
  id_carrera: number;

  @IsOptional()
  @IsNumber()
  gestion?: number;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  nombre?: string;

  @IsNotEmpty()
  @IsNumber()
  id_modalidad: number;

  @IsOptional()
  @IsDateString()
  fecha_inicio?: Date;

  @IsOptional()
  @IsDateString()
  fecha_fin?: Date;

  @IsOptional()
  @IsDateString()
  fecha_inicio_inscrito?: Date;

  @IsOptional()
  @IsDateString()
  fecha_fin_inscrito?: Date;

  @IsOptional()
  @IsNumber()
  numero_max_cuotas?: number;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  documento?: string;

  @IsOptional()
  @IsNumber()
  costo_total?: number;

  @IsOptional()
  @IsString()
  formato_contrato?: string;

  @IsOptional()
  @IsString()
  formato_contrato_docente?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}