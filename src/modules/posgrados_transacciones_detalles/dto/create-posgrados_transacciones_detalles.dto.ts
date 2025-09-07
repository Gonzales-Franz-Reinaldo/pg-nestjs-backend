import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreatePosgradosTransaccionesDetallesDto {
  @IsNotEmpty()
  @IsNumber()
  id_posgrado_transaccion: number;

  @IsNotEmpty()
  @IsNumber()
  id_posgrado_contrato_detalle: number;

  @IsOptional()
  @IsDateString()
  fecha_deposito?: Date;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  numero_deposito?: string;

  @IsOptional()
  @IsNumber()
  monto_deposito?: number;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  fotografia_deposito?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  usado_transaccion?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}