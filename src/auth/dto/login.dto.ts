import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ 
    description: 'Nombre de usuario o email', 
    example: 'admin@example.com'
  })
  @IsString()
  @IsNotEmpty()
  username: string;

  @ApiProperty({ 
    description: 'Contraseña del usuario', 
    example: 'password123' 
  })
  @IsString()
  @IsNotEmpty()
  password: string;
}