import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateCarrerasDto {
  @IsNotEmpty()
  @IsNumber()
  id_facultad: number;

  @IsNotEmpty()
  @IsNumber()
  id_modalidad: number;

  @IsNotEmpty()
  @IsNumber()
  id_carrera_nivel_academico: number;

  @IsNotEmpty()
  @IsNumber()
  id_sede: number;

  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  nombre: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  nombre_abreviado?: string;

  @IsOptional()
  @IsDateString()
  fecha_aprobacion_curriculo?: Date;

  @IsOptional()
  @IsDateString()
  fecha_creacion?: Date;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  resolucion?: string;

  @IsOptional()
  @IsString()
  @MaxLength(150)
  direccion?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  latitud?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  longitud?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  fax?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  telefono?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  telefono_interno?: string;

  @IsOptional()
  @IsString()
  @MaxLength(12)
  casilla?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  email?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  sitio_web?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}