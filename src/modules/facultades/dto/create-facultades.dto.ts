import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateFacultadesDto {
  @IsNotEmpty()
  @IsNumber()
  id_area: number;

  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  nombre: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  nombre_abreviado?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  direccion?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  telefono?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  telefono_interno?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  fax?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  email?: string;

  @IsOptional()
  @IsString()
  @MaxLength(25)
  latitud?: string;

  @IsOptional()
  @IsString()
  @MaxLength(25)
  longitud?: string;

  @IsOptional()
  @IsDateString()
  fecha_creacion?: Date;

  @IsOptional()
  @IsString()
  @MaxLength(60)
  escudo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(60)
  imagen?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado_virtual?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}