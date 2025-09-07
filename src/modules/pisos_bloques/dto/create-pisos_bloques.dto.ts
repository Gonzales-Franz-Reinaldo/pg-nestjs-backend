import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreatePisosBloquesDto {
  @IsOptional()
  @IsNumber()
  id_bloque?: number;

  @IsOptional()
  @IsNumber()
  id_piso?: number;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  nombre?: string;

  @IsOptional()
  @IsNumber()
  cantidad_ambientes?: number;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  imagen?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}