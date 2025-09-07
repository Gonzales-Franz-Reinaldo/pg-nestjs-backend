import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateFacultadesEdificiosDto {
  @IsOptional()
  @IsNumber()
  id_facultad?: number;

  @IsOptional()
  @IsNumber()
  id_edificio?: number;

  @IsOptional()
  @IsDateString()
  fecha_asignacion?: Date;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}