import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateMenusPrincipalesDto {
  @IsNotEmpty()
  @IsNumber()
  id_modulo: number;

  @IsNotEmpty()
  @IsString()
  @MaxLength(250)
  nombre: string;

  @IsOptional()
  @IsString()
  @MaxLength(70)
  icono?: string;

  @IsOptional()
  @IsNumber()
  orden?: number;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}