import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateTiposEvaluacionesNotasDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(3)
  nombre: string;

  @IsOptional()
  @IsNumber()
  parcial?: number;

  @IsOptional()
  @IsNumber()
  practica?: number;

  @IsOptional()
  @IsNumber()
  laboratorio?: number;

  @IsOptional()
  @IsNumber()
  examen_final?: number;

  @IsOptional()
  @IsNumber()
  nota_minima_aprobacion?: number;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}