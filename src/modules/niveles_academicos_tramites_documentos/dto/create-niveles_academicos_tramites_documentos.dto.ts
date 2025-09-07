import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateNivelesAcademicosTramitesDocumentosDto {
  @IsNotEmpty()
  @IsNumber()
  id_nivel_academico: number;

  @IsNotEmpty()
  @IsNumber()
  id_tramite_documento: number;

  @IsOptional()
  @IsDateString()
  fecha?: Date;

  @IsOptional()
  @IsString()
  @MaxLength(1)
  estado?: string;
}