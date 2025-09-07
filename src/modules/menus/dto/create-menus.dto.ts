import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateMenusDto {
  @IsNotEmpty()
  @IsNumber()
  id_menu_principal: number;

  @IsNotEmpty()
  @IsString()
  @MaxLength(250)
  nombre: string;

  @IsNotEmpty()
  @IsString()
  @MaxLength(350)
  directorio: string;

  @IsOptional()
  @IsString()
  @MaxLength(70)
  icono?: string;

  @IsOptional()
  @IsString()
  @MaxLength(150)
  imagen?: string;

  @IsOptional()
  @IsString()
  @MaxLength(25)
  color?: string;

  @IsOptional()
  @IsNumber()
  orden?: number;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}