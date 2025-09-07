import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateSexosDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(15)
  nombre: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}