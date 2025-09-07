import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreatePersonasDto {
  @IsNotEmpty()
  @IsNumber()
  id_localidad: number;

  @IsOptional()
  @IsString()
  @MaxLength(15)
  numero_identificacion_personal?: string;

  @IsNotEmpty()
  @IsNumber()
  id_emision_cedula: number;

  @IsNotEmpty()
  @IsString()
  @MaxLength(20)
  paterno: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  materno?: string;

  @IsNotEmpty()
  @IsString()
  @MaxLength(65)
  nombre: string;

  @IsNotEmpty()
  @IsNumber()
  id_sexo: number;

  @IsNotEmpty()
  @IsNumber()
  id_grupo_sanguineo: number;

  @IsOptional()
  @IsDateString()
  fecha_nacimiento?: Date;

  @IsOptional()
  @IsString()
  @MaxLength(60)
  direccion?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  latitud?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  longitud?: string;

  @IsOptional()
  @IsString()
  @MaxLength(12)
  telefono_celular?: string;

  @IsOptional()
  @IsString()
  @MaxLength(12)
  telefono_fijo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  zona?: string;

  @IsNotEmpty()
  @IsNumber()
  id_estado_civil: number;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  email?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  fotografia?: string;

  @IsOptional()
  @IsString()
  @MaxLength(10)
  abreviacion_titulo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string = 'S';
}