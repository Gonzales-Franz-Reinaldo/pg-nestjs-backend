import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreatePosgradoAsignacionesHorariosDto {
  @IsNotEmpty()
  @IsNumber()
  id_posgrado_asignacion_docente: number;

  @IsNotEmpty()
  @IsNumber()
  id_ambiente: number;

  @IsNotEmpty()
  @IsNumber()
  id_dia: number;

  @IsNotEmpty()
  @IsNumber()
  id_hora_clase: number;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  clase_link?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  clase_descripcion?: string;

  @IsOptional()
  @IsDateString()
  fecha_registro?: Date;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}