import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateGestionesPeriodosDto {
  @IsNotEmpty()
  @IsNumber()
  gestion: number;

  @IsNotEmpty()
  @IsNumber()
  periodo: number;

  @IsNotEmpty()
  @IsString()
  @MaxLength(1)
  tipo: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}