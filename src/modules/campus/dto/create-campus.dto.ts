import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateCampusDto {
  @IsOptional()
  @IsString()
  @MaxLength(70)
  nombre?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  direccion?: string;

  @IsOptional()
  @IsString()
  @MaxLength(5000)
  poligono?: string;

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
  @MaxLength(255)
  imagen?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}