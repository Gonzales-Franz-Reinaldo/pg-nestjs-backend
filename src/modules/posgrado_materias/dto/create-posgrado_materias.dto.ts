import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreatePosgradoMateriasDto {
  @IsNotEmpty()
  @IsNumber()
  id_posgrado_programa: number;

  @IsNotEmpty()
  @IsNumber()
  id_posgrado_nivel: number;

  @IsNotEmpty()
  @IsString()
  @MaxLength(6)
  sigla: string;

  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  nombre: string;

  @IsOptional()
  @IsNumber()
  nivel_curso?: number;

  @IsOptional()
  @IsNumber()
  cantidad_hora_teorica?: number;

  @IsOptional()
  @IsNumber()
  cantidad_hora_practica?: number;

  @IsOptional()
  @IsNumber()
  cantidad_hora_laboratorio?: number;

  @IsOptional()
  @IsNumber()
  cantidad_hora_plataforma?: number;

  @IsOptional()
  @IsNumber()
  cantidad_hora_virtual?: number;

  @IsOptional()
  @IsNumber()
  cantidad_credito?: number;

  @IsOptional()
  @IsString()
  @MaxLength(7)
  color?: string;

  @IsOptional()
  @IsString()
  @MaxLength(35)
  icono?: string;

  @IsOptional()
  @IsString()
  @MaxLength(250)
  imagen?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}