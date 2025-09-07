import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreatePersonasRolesDto {
  @IsNotEmpty()
  @IsNumber()
  id_persona: number;

  @IsNotEmpty()
  @IsNumber()
  id_rol: number;

  @IsOptional()
  @IsDateString()
  fecha_asignacion?: Date;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}