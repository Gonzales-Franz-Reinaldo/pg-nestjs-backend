import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateAreasDto {
  @IsNotEmpty()
  @IsNumber()
  id_universidad: number;

  @IsOptional()
  @IsString()
  @MaxLength(150)
  nombre?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  nombre_abreviado?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}