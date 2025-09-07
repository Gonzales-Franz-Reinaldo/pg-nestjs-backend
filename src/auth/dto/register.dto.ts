import { IsString, IsNotEmpty, IsEmail, IsOptional, MinLength, IsObject, IsDateString, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';

export class RegisterDto {
  
  @ApiProperty({ 
    description: 'Nombre de usuario único (será el email)', 
    example: 'juan.perez@email.com' 
  })
  @IsEmail()
  @IsNotEmpty()
  username: string;

  @ApiProperty({ 
    description: 'Contraseña (mínimo 6 caracteres)', 
    example: 'password123' 
  })
  @IsString()
  @MinLength(6)
  password: string;

  // 📋 DATOS PERSONALES OBLIGATORIOS
  @ApiProperty({ 
    description: 'Nombre de la persona', 
    example: 'Juan' 
  })
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiProperty({ 
    description: 'Apellido paterno', 
    example: 'Pérez' 
  })
  @IsString()
  @IsNotEmpty()
  paterno: string;

  @ApiProperty({ 
    description: 'Apellido materno', 
    example: 'González',
    required: false 
  })
  @IsString()
  @IsOptional()
  materno?: string;

  @ApiProperty({ 
    description: 'Número de cédula de identidad', 
    example: '12345678' 
  })
  @IsString()
  @IsNotEmpty()
  numero_identificacion_personal: string;

  @ApiProperty({ 
    description: 'Email de contacto', 
    example: 'juan.perez@email.com' 
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ 
    description: 'Teléfono celular', 
    example: '70123456',
    required: false 
  })
  @IsString()
  @IsOptional()
  telefono_celular?: string;

  @ApiProperty({ 
    description: 'Fecha de nacimiento (YYYY-MM-DD)', 
    example: '1995-05-15' 
  })
  @IsDateString()
  @IsNotEmpty()
  fecha_nacimiento: string;

  @ApiProperty({ 
    description: 'Dirección', 
    example: 'Av. Siempre Viva 123',
    required: false 
  })
  @IsString()
  @IsOptional()
  direccion?: string;

  // 📋 IDs DE TABLAS RELACIONADAS (con valores por defecto)
  @ApiProperty({ 
    description: 'ID de localidad', 
    example: 1,
    default: 1 
  })
  @IsNumber()
  @IsOptional()
  @Transform(({ value }) => value || 1)
  id_localidad: number = 1;

  @ApiProperty({ 
    description: 'ID de emisión de cédula', 
    example: 1,
    default: 1 
  })
  @IsNumber()
  @IsOptional()
  @Transform(({ value }) => value || 1)
  id_emision_cedula: number = 1;

  @ApiProperty({ 
    description: 'ID de sexo (1=Masculino, 2=Femenino)', 
    example: 1 
  })
  @IsNumber()
  @IsNotEmpty()
  id_sexo: number;

  @ApiProperty({ 
    description: 'ID de grupo sanguíneo', 
    example: 1,
    default: 1 
  })
  @IsNumber()
  @IsOptional()
  @Transform(({ value }) => value || 1)
  id_grupo_sanguineo: number = 1;

  @ApiProperty({ 
    description: 'ID de estado civil', 
    example: 1,
    default: 1 
  })
  @IsNumber()
  @IsOptional()
  @Transform(({ value }) => value || 1)
  id_estado_civil: number = 1;

  @ApiProperty({ 
    description: 'Tipo de usuario', 
    example: 1,
    default: 1 
  })
  @IsNumber()
  @IsOptional()
  @Transform(({ value }) => value || 1)
  tipo: number = 1;

  @ApiProperty({ 
    description: 'ID del rol a asignar (opcional, por defecto ESTUDIANTE)', 
    example: 4,
    required: false 
  })
  @IsNumber()
  @IsOptional()
  id_rol?: number;
}