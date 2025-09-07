import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreatePersonasAdministrativosDto {
  @IsNotEmpty()
  @IsNumber()
  id_persona: number;

  @IsOptional()
  @IsString()
  @MaxLength(150)
  cargo?: string;

  @IsOptional()
  @IsDateString()
  fecha?: Date;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}