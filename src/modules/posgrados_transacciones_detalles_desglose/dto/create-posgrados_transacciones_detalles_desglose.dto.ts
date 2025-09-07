import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreatePosgradosTransaccionesDetallesDesgloseDto {
  @IsNotEmpty()
  @IsNumber()
  id_posgrado_contrato_detalle: number;

  @IsNotEmpty()
  @IsNumber()
  id_posgrado_transaccion_detalle: number;

  @IsOptional()
  @IsNumber()
  monto_desglosado?: number;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  descripcion?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}