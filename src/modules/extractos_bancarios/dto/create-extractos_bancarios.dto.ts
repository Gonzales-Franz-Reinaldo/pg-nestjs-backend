import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateExtractosBancariosDto {
  @IsOptional()
  @IsString()
  @MaxLength(200)
  nombre_completo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  carnet_identidad?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  numero_codigo?: string;

  @IsOptional()
  @IsNumber()
  monto?: number;

  @IsOptional()
  @IsDateString()
  fecha?: Date;

  @IsOptional()
  hora?: any;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  procesando?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}