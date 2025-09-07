import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateSedesDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(35)
  nombre: string;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}