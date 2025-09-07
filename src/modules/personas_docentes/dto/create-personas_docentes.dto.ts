import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreatePersonasDocentesDto {
  @IsNotEmpty()
  @IsNumber()
  id_persona: number;

  @IsOptional()
  @IsDateString()
  fecha_ingreso?: Date;

  @IsOptional()
  @IsDateString()
  fecha?: Date;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}