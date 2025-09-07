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
import { PersonasDocentesService } from './personas_docentes.service';
import { CreatePersonasDocentesDto } from './dto/create-personas_docentes.dto';
import { UpdatePersonasDocentesDto } from './dto/update-personas_docentes.dto';
import { PersonasDocentes } from './entities/personas_docentes.entity';

@ApiTags('personas_docentes')
@Controller('personas_docentes')
export class PersonasDocentesController {
  constructor(private readonly personasDocentesService: PersonasDocentesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new personas_docentes' })
  @ApiResponse({ status: 201, description: 'The personas_docentes has been successfully created.', type: PersonasDocentes })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePersonasDocentesDto): Promise<PersonasDocentes> {
    return await this.personasDocentesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all personas_docentes records' })
  @ApiResponse({ status: 200, description: 'List of all personas_docentes records.', type: [PersonasDocentes] })
  async findAll(): Promise<PersonasDocentes[]> {
    return await this.personasDocentesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a personas_docentes by id' })
  @ApiResponse({ status: 200, description: 'The personas_docentes record.', type: PersonasDocentes })
  @ApiResponse({ status: 404, description: 'PersonasDocentes not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PersonasDocentes> {
    return await this.personasDocentesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a personas_docentes' })
  @ApiResponse({ status: 200, description: 'The personas_docentes has been successfully updated.', type: PersonasDocentes })
  @ApiResponse({ status: 404, description: 'PersonasDocentes not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePersonasDocentesDto
  ): Promise<PersonasDocentes> {
    return await this.personasDocentesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a personas_docentes' })
  @ApiResponse({ status: 204, description: 'The personas_docentes has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PersonasDocentes not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.personasDocentesService.remove(id);
  }
}