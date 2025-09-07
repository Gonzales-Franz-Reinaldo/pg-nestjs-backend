import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateDepartamentosDto {
  @IsNotEmpty()
  @IsNumber()
  id_pais: number;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  nombre?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}