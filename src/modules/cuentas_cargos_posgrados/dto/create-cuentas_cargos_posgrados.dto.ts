import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateCuentasCargosPosgradosDto {
  @IsNotEmpty()
  @IsNumber()
  id_posgrado_programa: number;

  @IsOptional()
  @IsString()
  @MaxLength(250)
  nombre?: string;

  @IsOptional()
  @IsString()
  @MaxLength(250)
  numero_formulario?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}