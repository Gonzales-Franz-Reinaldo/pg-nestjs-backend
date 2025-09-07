import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreatePosgradosContratosDetallesDesgloseDto {
  @IsNotEmpty()
  @IsNumber()
  id_posgrado_contrato_detalle: number;

  @IsOptional()
  @IsNumber()
  monto?: number;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  descripcion?: string;

  @IsOptional()
  @IsBoolean()
  pagado?: boolean;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}