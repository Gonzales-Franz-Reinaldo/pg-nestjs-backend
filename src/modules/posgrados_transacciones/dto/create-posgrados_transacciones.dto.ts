import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreatePosgradosTransaccionesDto {
  @IsNotEmpty()
  @IsNumber()
  id_posgrado_contrato: number;

  @IsNotEmpty()
  @IsNumber()
  id_persona_alumno_posgrado: number;

  @IsOptional()
  @IsDateString()
  fecha_transaccion?: Date;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}