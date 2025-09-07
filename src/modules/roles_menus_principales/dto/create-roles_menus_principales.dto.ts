import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateRolesMenusPrincipalesDto {
  @IsNotEmpty()
  @IsNumber()
  id_rol: number;

  @IsNotEmpty()
  @IsNumber()
  id_menu_principal: number;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}