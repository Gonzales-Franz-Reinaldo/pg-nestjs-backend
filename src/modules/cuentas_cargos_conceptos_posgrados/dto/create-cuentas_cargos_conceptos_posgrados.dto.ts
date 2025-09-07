import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateCuentasCargosConceptosPosgradosDto {
  @IsNotEmpty()
  @IsNumber()
  id_cuenta_cargo_posgrado_concepto: number;

  @IsOptional()
  @IsNumber()
  costo?: number;

  @IsOptional()
  @IsNumber()
  porcentaje?: number;

  @IsOptional()
  @IsNumber()
  descuento?: number;

  @IsOptional()
  @IsNumber()
  monto_pagar?: number;

  @IsOptional()
  @IsDateString()
  fecha?: Date;

  @IsOptional()
  @IsBoolean()
  desglose?: boolean;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}