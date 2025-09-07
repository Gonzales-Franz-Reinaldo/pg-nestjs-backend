import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateEdificiosDto {
  @IsOptional()
  @IsNumber()
  id_campus?: number;

  @IsOptional()
  @IsString()
  @MaxLength(70)
  nombre?: string;

  @IsOptional()
  @IsString()
  @MaxLength(90)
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
  @MaxLength(255)
  imagen?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}