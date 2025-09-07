import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateHorasClasesDto {
  @IsOptional()
  @IsNumber()
  numero?: number;

  @IsOptional()
  hora_inicio?: any;

  @IsOptional()
  hora_fin?: any;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}