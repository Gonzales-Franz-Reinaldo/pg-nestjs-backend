import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpStatus,
  HttpCode, 
  UseGuards,
  ParseIntPipe
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiResponse, ApiOperation } from '@nestjs/swagger';
import { UsuariosService } from './usuarios.service';
import { CreateUsuariosDto } from './dto/create-usuarios.dto';
import { UpdateUsuariosDto } from './dto/update-usuarios.dto';
import { Usuarios } from './entities/usuarios.entity';

import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { RequiresAdmin, RequiresSuperAdmin, Roles } from '../../auth/decorators/roles.decorator';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';


@ApiTags('usuarios')
@Controller('usuarios')
@UseGuards(JwtAuthGuard) // Proteger todo el controlador
@ApiBearerAuth('JWT-auth')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Post()
  @UseGuards(RolesGuard)
  @RequiresSuperAdmin() // Solo super admin puede crear usuarios
  @ApiOperation({ summary: 'Create a new usuarios' })
  @ApiResponse({ status: 201, description: 'The usuarios has been successfully created.', type: Usuarios })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 403, description: 'Acceso denegado - Se requiere rol SUPER_ADMIN.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateUsuariosDto): Promise<Usuarios> {
    return await this.usuariosService.create(createDto);
  }

  @Get()
  @UseGuards(RolesGuard)
  @RequiresAdmin() // Admin o superior puede ver todos los usuarios
  @ApiOperation({ summary: 'Get all usuarios records' })
  @ApiResponse({ status: 200, description: 'List of all usuarios records.', type: [Usuarios] })
  @ApiResponse({ status: 403, description: 'Acceso denegado - Se requiere rol ADMIN o superior.' })
  async findAll(): Promise<Usuarios[]> {
    return await this.usuariosService.findAll();
  }

  @Get('profile')
  @ApiOperation({ summary: 'Get current user profile - ANY AUTHENTICATED USER' })
  @ApiResponse({ status: 200, description: 'Perfil del usuario actual.', type: Usuarios })
  async getCurrentUser(@CurrentUser() user: any): Promise<any> {
    // ✅ Cualquier usuario autenticado puede ver su propio perfil
    return await this.usuariosService.findOne(user.userId);
  }

  @Get(':id')
  @UseGuards(RolesGuard)
  @Roles('Administrador', 'Super Administrador', 'Docente') // Admin, docentes pueden ver usuarios específicos
  @ApiOperation({ summary: 'Get a usuario by id - ADMIN/DOCENTE ONLY' })
  @ApiResponse({ status: 200, description: 'Usuario encontrado.', type: Usuarios })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado.' })
  @ApiResponse({ status: 403, description: 'Acceso denegado.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Usuarios> {
    return await this.usuariosService.findOne(id);
  }



  @Patch(':id')
  @UseGuards(RolesGuard)
  @RequiresAdmin() // Solo admin puede actualizar usuarios
  @ApiOperation({ summary: 'Update a usuarios' })
  @ApiResponse({ status: 200, description: 'The usuarios has been successfully updated.', type: Usuarios })
  @ApiResponse({ status: 404, description: 'Usuarios not found.' })
  @ApiResponse({ status: 403, description: 'Acceso denegado.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateUsuariosDto
  ): Promise<Usuarios> {
    return await this.usuariosService.update(id, updateDto);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @RequiresSuperAdmin() // Solo super admin puede eliminar usuarios
  @ApiOperation({ summary: 'Delete a usuarios' })
  @ApiResponse({ status: 204, description: 'The usuarios has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Usuarios not found.' })
  @ApiResponse({ status: 403, description: 'Acceso denegado.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.usuariosService.remove(id);
  }
}