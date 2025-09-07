import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateCarrerasNivelesAcademicosDto {
  @IsOptional()
  @IsString()
  @MaxLength(35)
  nombre?: string;

  @IsOptional()
  @IsString()
  @MaxLength(350)
  descripcion?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}