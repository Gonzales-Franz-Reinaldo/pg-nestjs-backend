import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateMontosExcedentesDto {
  @IsNotEmpty()
  @IsNumber()
  id_posgrado_transaccion_detalle: number;

  @IsOptional()
  @IsNumber()
  monto_excedente?: number;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  procesando?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}