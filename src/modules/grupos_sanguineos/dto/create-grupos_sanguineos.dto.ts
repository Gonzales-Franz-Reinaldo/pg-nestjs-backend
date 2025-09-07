import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateGruposSanguineosDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(15)
  nombre: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}