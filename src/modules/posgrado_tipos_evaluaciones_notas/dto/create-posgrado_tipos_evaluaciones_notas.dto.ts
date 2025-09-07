import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreatePosgradoTiposEvaluacionesNotasDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(3)
  nombre: string;

  @IsNotEmpty()
  configuracion: any;

  @IsOptional()
  @IsNumber()
  nota_minima_aprobacion?: number;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}