import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreatePosgradoCalificacionesDto {
  @IsNotEmpty()
  @IsNumber()
  id_persona_alumno_posgrado: number;

  @IsNotEmpty()
  @IsNumber()
  id_posgrado_asignacion_docente: number;

  @IsOptional()
  @IsNumber()
  tipo_programacion?: number;

  @IsOptional()
  control_asistencia?: any;

  @IsOptional()
  configuracion?: any;

  @IsOptional()
  @IsNumber()
  calificacion1?: number;

  @IsOptional()
  @IsNumber()
  calificacion2?: number;

  @IsOptional()
  @IsNumber()
  calificacion3?: number;

  @IsOptional()
  @IsNumber()
  calificacion4?: number;

  @IsOptional()
  @IsNumber()
  calificacion5?: number;

  @IsOptional()
  @IsNumber()
  calificacion6?: number;

  @IsOptional()
  @IsNumber()
  calificacion7?: number;

  @IsOptional()
  @IsNumber()
  calificacion8?: number;

  @IsOptional()
  @IsNumber()
  calificacion9?: number;

  @IsOptional()
  @IsNumber()
  calificacion10?: number;

  @IsOptional()
  @IsNumber()
  calificacion11?: number;

  @IsOptional()
  @IsNumber()
  calificacion12?: number;

  @IsOptional()
  @IsNumber()
  calificacion13?: number;

  @IsOptional()
  @IsNumber()
  calificacion14?: number;

  @IsOptional()
  @IsNumber()
  calificacion15?: number;

  @IsOptional()
  @IsNumber()
  calificacion16?: number;

  @IsOptional()
  @IsNumber()
  calificacion17?: number;

  @IsOptional()
  @IsNumber()
  calificacion18?: number;

  @IsOptional()
  @IsNumber()
  calificacion19?: number;

  @IsOptional()
  @IsNumber()
  calificacion20?: number;

  @IsOptional()
  @IsNumber()
  nota_final?: number;

  @IsOptional()
  @IsNumber()
  nota_2da_instancia?: number;

  @IsOptional()
  @IsNumber()
  nota_examen_mesa?: number;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  observacion?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  tipo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}