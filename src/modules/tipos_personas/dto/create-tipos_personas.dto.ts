import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateTiposPersonasDto {
  @IsNotEmpty()
  @IsNumber()
  id_persona: number;

  @IsNotEmpty()
  @IsNumber()
  id_rol: number;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  tipo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}