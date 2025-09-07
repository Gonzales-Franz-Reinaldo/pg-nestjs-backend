import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpStatus,
  HttpCode, ParseIntPipe
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth,ApiResponse, ApiOperation } from '@nestjs/swagger';
import { PersonasService } from './personas.service';
import { CreatePersonasDto } from './dto/create-personas.dto';
import { UpdatePersonasDto } from './dto/update-personas.dto';
import { Personas } from './entities/personas.entity';

import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { RequiresAdmin, Roles } from '../../auth/decorators/roles.decorator';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { UseGuards } from '@nestjs/common';


@ApiTags('personas')
@Controller('personas')
@UseGuards(JwtAuthGuard) // Proteger todo el controlador
@ApiBearerAuth('JWT-auth')
export class PersonasController {
  constructor(private readonly personasService: PersonasService) {}

  @Post()
  @UseGuards(RolesGuard)
  @RequiresAdmin() // Solo admin puede crear personas
  @ApiOperation({ summary: 'Create a new personas' })
  @ApiResponse({ status: 201, description: 'The personas has been successfully created.', type: Personas })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePersonasDto): Promise<Personas> {
    return await this.personasService.create(createDto);
  }

  @Get()
  @UseGuards(RolesGuard)
  @Roles('Administrador', 'Super Administrador', 'Docente') // Admin y docentes pueden ver personas
  @ApiOperation({ summary: 'Get all personas records' })
  @ApiResponse({ status: 200, description: 'List of all personas records.', type: [Personas] })
  @ApiResponse({ status: 404, description: 'Personas not found.' })
  @HttpCode(HttpStatus.OK)
  async findAll(): Promise<Personas[]> {
    return await this.personasService.findAll();
  }

  @Get('my-profile')
  @ApiOperation({ summary: 'Get current user persona profile - ANY USER' })
  async getMyProfile(@CurrentUser() user: any) {
    // Buscar persona por ID de usuario
    try {
      // Buscar el usuario primero para obtener id_persona
      const usuarios = await this.personasService.findAll(); // Necesitarás UsuariosService aquí
      const usuario = usuarios.find((u: any) => u.id === user.userId);
      if (!usuario) {
        throw new Error('Usuario no encontrado');
      }
      return {
        message: 'Perfil del usuario',
        userId: user.userId,
        username: user.username,
        roles: user.roles,
        profile: user.profile
      };
    } catch (error) {
      return { error: 'No se pudo obtener el perfil' };
    }
  }

  @Get(':id')
  @UseGuards(RolesGuard)
  @Roles('Administrador', 'Super Administrador', 'Docente') //  Solo ciertos roles
  @ApiOperation({ summary: 'Get a personas by id' })
  @ApiResponse({ status: 200, description: 'The personas record.', type: Personas })
  @ApiResponse({ status: 404, description: 'Personas not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Personas> {
    return await this.personasService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(RolesGuard)
  @RequiresAdmin() // Solo admin puede actualizar
  @ApiOperation({ summary: 'Update a personas' })
  @ApiResponse({ status: 200, description: 'The personas has been successfully updated.', type: Personas })
  @ApiResponse({ status: 404, description: 'Personas not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePersonasDto
  ): Promise<Personas> {
    return await this.personasService.update(id, updateDto);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @RequiresAdmin() // ✅ Solo admin puede eliminar
  @ApiOperation({ summary: 'Delete a personas' })
  @ApiResponse({ status: 204, description: 'The personas has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Personas not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.personasService.remove(id);
  }
}