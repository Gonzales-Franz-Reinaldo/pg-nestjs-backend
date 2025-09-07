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
import { PersonasAlumnosPosgradosService } from './personas_alumnos_posgrados.service';
import { CreatePersonasAlumnosPosgradosDto } from './dto/create-personas_alumnos_posgrados.dto';
import { UpdatePersonasAlumnosPosgradosDto } from './dto/update-personas_alumnos_posgrados.dto';
import { PersonasAlumnosPosgrados } from './entities/personas_alumnos_posgrados.entity';

@ApiTags('personas_alumnos_posgrados')
@Controller('personas_alumnos_posgrados')
export class PersonasAlumnosPosgradosController {
  constructor(private readonly personasAlumnosPosgradosService: PersonasAlumnosPosgradosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new personas_alumnos_posgrados' })
  @ApiResponse({ status: 201, description: 'The personas_alumnos_posgrados has been successfully created.', type: PersonasAlumnosPosgrados })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePersonasAlumnosPosgradosDto): Promise<PersonasAlumnosPosgrados> {
    return await this.personasAlumnosPosgradosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all personas_alumnos_posgrados records' })
  @ApiResponse({ status: 200, description: 'List of all personas_alumnos_posgrados records.', type: [PersonasAlumnosPosgrados] })
  async findAll(): Promise<PersonasAlumnosPosgrados[]> {
    return await this.personasAlumnosPosgradosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a personas_alumnos_posgrados by id' })
  @ApiResponse({ status: 200, description: 'The personas_alumnos_posgrados record.', type: PersonasAlumnosPosgrados })
  @ApiResponse({ status: 404, description: 'PersonasAlumnosPosgrados not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PersonasAlumnosPosgrados> {
    return await this.personasAlumnosPosgradosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a personas_alumnos_posgrados' })
  @ApiResponse({ status: 200, description: 'The personas_alumnos_posgrados has been successfully updated.', type: PersonasAlumnosPosgrados })
  @ApiResponse({ status: 404, description: 'PersonasAlumnosPosgrados not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePersonasAlumnosPosgradosDto
  ): Promise<PersonasAlumnosPosgrados> {
    return await this.personasAlumnosPosgradosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a personas_alumnos_posgrados' })
  @ApiResponse({ status: 204, description: 'The personas_alumnos_posgrados has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PersonasAlumnosPosgrados not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.personasAlumnosPosgradosService.remove(id);
  }
}