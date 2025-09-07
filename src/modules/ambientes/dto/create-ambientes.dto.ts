import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateAmbientesDto {
  @IsOptional()
  @IsNumber()
  id_piso_bloque?: number;

  @IsOptional()
  @IsNumber()
  id_tipo_ambiente?: number;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  nombre?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  codigo?: string;

  @IsOptional()
  @IsNumber()
  capacidad?: number;

  @IsOptional()
  @IsNumber()
  metro_cuadrado?: number;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  imagen_exterior?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  imagen_interior?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}