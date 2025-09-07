import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreatePosgradoAsignacionesDocentesDto {
  @IsNotEmpty()
  @IsNumber()
  id_persona_docente: number;

  @IsNotEmpty()
  @IsNumber()
  id_posgrado_materia: number;

  @IsOptional()
  @IsNumber()
  id_posgrado_tipo_evaluacion_nota?: number;

  @IsNotEmpty()
  @IsNumber()
  id_gestion_periodo: number;

  @IsOptional()
  @IsString()
  @MaxLength(3)
  tipo_calificacion?: string;

  @IsOptional()
  @IsString()
  @MaxLength(3)
  grupo?: string;

  @IsOptional()
  @IsNumber()
  cupo_maximo_estudiante?: number;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  finaliza_planilla_calificacion?: string;

  @IsOptional()
  @IsDateString()
  fecha_limite_examen_final?: Date;

  @IsOptional()
  @IsDateString()
  fecha_limite_nota_2da_instancia?: Date;

  @IsOptional()
  @IsDateString()
  fecha_limite_nota_examen_mesa?: Date;

  @IsOptional()
  @IsDateString()
  fecha_finalizacion_planilla?: Date;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  hash?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  codigo_barras?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  codigo_qr?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}