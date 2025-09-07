import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateProvinciasDto {
  @IsNotEmpty()
  @IsNumber()
  id_departamento: number;

  @IsOptional()
  @IsString()
  @MaxLength(40)
  nombre?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}