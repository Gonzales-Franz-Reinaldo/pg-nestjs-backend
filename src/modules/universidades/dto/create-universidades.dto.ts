import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateUniversidadesDto {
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
  @MaxLength(50)
  inicial?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}