import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateLocalidadesDto {
  @IsNotEmpty()
  @IsNumber()
  id_provincia: number;

  @IsNotEmpty()
  @IsString()
  @MaxLength(40)
  nombre: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}