import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateCuentasCargosPosgradosConceptosDto {
  @IsNotEmpty()
  @IsNumber()
  id_cuenta_cargo_posgrado: number;

  @IsNotEmpty()
  @IsNumber()
  id_cuenta_concepto: number;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  tiene_descuento?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}