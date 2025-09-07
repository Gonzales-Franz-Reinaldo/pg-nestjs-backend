import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreatePosgradoClasesVideosDto {
  @IsNotEmpty()
  @IsNumber()
  id_posgrado_asignacion_horario: number;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  clase_link?: string;

  @IsOptional()
  @IsDateString()
  clase_fecha?: Date;

  @IsOptional()
  @IsDateString()
  clase_hora_inicio?: Date;

  @IsOptional()
  @IsDateString()
  clase_hora_fin?: Date;

  @IsOptional()
  @IsDateString()
  clase_duracion?: Date;

  @IsOptional()
  @IsDateString()
  fecha_registro?: Date;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}