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
import { ApiTags, ApiResponse, ApiOperation } from '@nestjs/swagger';
import { PersonasFacultadesAdministradoresService } from './personas_facultades_administradores.service';
import { CreatePersonasFacultadesAdministradoresDto } from './dto/create-personas_facultades_administradores.dto';
import { UpdatePersonasFacultadesAdministradoresDto } from './dto/update-personas_facultades_administradores.dto';
import { PersonasFacultadesAdministradores } from './entities/personas_facultades_administradores.entity';

@ApiTags('personas_facultades_administradores')
@Controller('personas_facultades_administradores')
export class PersonasFacultadesAdministradoresController {
  constructor(private readonly personasFacultadesAdministradoresService: PersonasFacultadesAdministradoresService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new personas_facultades_administradores' })
  @ApiResponse({ status: 201, description: 'The personas_facultades_administradores has been successfully created.', type: PersonasFacultadesAdministradores })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePersonasFacultadesAdministradoresDto): Promise<PersonasFacultadesAdministradores> {
    return await this.personasFacultadesAdministradoresService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all personas_facultades_administradores records' })
  @ApiResponse({ status: 200, description: 'List of all personas_facultades_administradores records.', type: [PersonasFacultadesAdministradores] })
  async findAll(): Promise<PersonasFacultadesAdministradores[]> {
    return await this.personasFacultadesAdministradoresService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a personas_facultades_administradores by id' })
  @ApiResponse({ status: 200, description: 'The personas_facultades_administradores record.', type: PersonasFacultadesAdministradores })
  @ApiResponse({ status: 404, description: 'PersonasFacultadesAdministradores not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PersonasFacultadesAdministradores> {
    return await this.personasFacultadesAdministradoresService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a personas_facultades_administradores' })
  @ApiResponse({ status: 200, description: 'The personas_facultades_administradores has been successfully updated.', type: PersonasFacultadesAdministradores })
  @ApiResponse({ status: 404, description: 'PersonasFacultadesAdministradores not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePersonasFacultadesAdministradoresDto
  ): Promise<PersonasFacultadesAdministradores> {
    return await this.personasFacultadesAdministradoresService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a personas_facultades_administradores' })
  @ApiResponse({ status: 204, description: 'The personas_facultades_administradores has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PersonasFacultadesAdministradores not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.personasFacultadesAdministradoresService.remove(id);
  }
}