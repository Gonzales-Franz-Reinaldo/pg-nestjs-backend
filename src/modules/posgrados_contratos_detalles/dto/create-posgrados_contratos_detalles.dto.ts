import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreatePosgradosContratosDetallesDto {
  @IsNotEmpty()
  @IsNumber()
  id_posgrado_contrato: number;

  @IsNotEmpty()
  @IsNumber()
  id_cuenta_cargo_concepto_posgrado: number;

  @IsOptional()
  @IsBoolean()
  pagado?: boolean;

  @IsOptional()
  @IsNumber()
  monto_pagado?: number;

  @IsOptional()
  @IsNumber()
  monto_adeudado?: number;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}