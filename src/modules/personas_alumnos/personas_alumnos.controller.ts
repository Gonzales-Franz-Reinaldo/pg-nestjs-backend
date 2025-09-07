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
import { PersonasAlumnosService } from './personas_alumnos.service';
import { CreatePersonasAlumnosDto } from './dto/create-personas_alumnos.dto';
import { UpdatePersonasAlumnosDto } from './dto/update-personas_alumnos.dto';
import { PersonasAlumnos } from './entities/personas_alumnos.entity';

@ApiTags('personas_alumnos')
@Controller('personas_alumnos')
export class PersonasAlumnosController {
  constructor(private readonly personasAlumnosService: PersonasAlumnosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new personas_alumnos' })
  @ApiResponse({ status: 201, description: 'The personas_alumnos has been successfully created.', type: PersonasAlumnos })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePersonasAlumnosDto): Promise<PersonasAlumnos> {
    return await this.personasAlumnosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all personas_alumnos records' })
  @ApiResponse({ status: 200, description: 'List of all personas_alumnos records.', type: [PersonasAlumnos] })
  async findAll(): Promise<PersonasAlumnos[]> {
    return await this.personasAlumnosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a personas_alumnos by id' })
  @ApiResponse({ status: 200, description: 'The personas_alumnos record.', type: PersonasAlumnos })
  @ApiResponse({ status: 404, description: 'PersonasAlumnos not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PersonasAlumnos> {
    return await this.personasAlumnosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a personas_alumnos' })
  @ApiResponse({ status: 200, description: 'The personas_alumnos has been successfully updated.', type: PersonasAlumnos })
  @ApiResponse({ status: 404, description: 'PersonasAlumnos not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePersonasAlumnosDto
  ): Promise<PersonasAlumnos> {
    return await this.personasAlumnosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a personas_alumnos' })
  @ApiResponse({ status: 204, description: 'The personas_alumnos has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PersonasAlumnos not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.personasAlumnosService.remove(id);
  }
}