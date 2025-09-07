import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateUsuariosDto {
  @IsNotEmpty()
  @IsNumber()
  id_persona: number;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  nombre_email?: string;

  @IsOptional()
  @IsString()
  @MaxLength(350)
  password?: string;

  @IsOptional()
  @IsNumber()
  tipo?: number;

  @IsOptional()
  @IsDateString()
  fecha?: Date;

  @IsOptional()
  @IsDateString()
  fecha_finalizacion?: Date;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  observacion?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}