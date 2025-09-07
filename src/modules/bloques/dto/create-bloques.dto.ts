import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateBloquesDto {
  @IsOptional()
  @IsNumber()
  id_edificio?: number;

  @IsOptional()
  @IsString()
  @MaxLength(70)
  nombre?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  imagen?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}