import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateConfiguracionesDto {
  @IsNotEmpty()
  @IsNumber()
  id_universidad: number;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  tipo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  descripcion?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}