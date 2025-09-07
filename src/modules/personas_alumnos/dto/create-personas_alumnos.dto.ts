import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreatePersonasAlumnosDto {
  @IsNotEmpty()
  @IsNumber()
  id_persona: number;

  @IsNotEmpty()
  @IsNumber()
  id_carrera: number;

  @IsOptional()
  @IsDateString()
  fecha?: Date;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}