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
import { PersonasDirectoresPosgradosService } from './personas_directores_posgrados.service';
import { CreatePersonasDirectoresPosgradosDto } from './dto/create-personas_directores_posgrados.dto';
import { UpdatePersonasDirectoresPosgradosDto } from './dto/update-personas_directores_posgrados.dto';
import { PersonasDirectoresPosgrados } from './entities/personas_directores_posgrados.entity';

@ApiTags('personas_directores_posgrados')
@Controller('personas_directores_posgrados')
export class PersonasDirectoresPosgradosController {
  constructor(private readonly personasDirectoresPosgradosService: PersonasDirectoresPosgradosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new personas_directores_posgrados' })
  @ApiResponse({ status: 201, description: 'The personas_directores_posgrados has been successfully created.', type: PersonasDirectoresPosgrados })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePersonasDirectoresPosgradosDto): Promise<PersonasDirectoresPosgrados> {
    return await this.personasDirectoresPosgradosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all personas_directores_posgrados records' })
  @ApiResponse({ status: 200, description: 'List of all personas_directores_posgrados records.', type: [PersonasDirectoresPosgrados] })
  async findAll(): Promise<PersonasDirectoresPosgrados[]> {
    return await this.personasDirectoresPosgradosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a personas_directores_posgrados by id' })
  @ApiResponse({ status: 200, description: 'The personas_directores_posgrados record.', type: PersonasDirectoresPosgrados })
  @ApiResponse({ status: 404, description: 'PersonasDirectoresPosgrados not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PersonasDirectoresPosgrados> {
    return await this.personasDirectoresPosgradosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a personas_directores_posgrados' })
  @ApiResponse({ status: 200, description: 'The personas_directores_posgrados has been successfully updated.', type: PersonasDirectoresPosgrados })
  @ApiResponse({ status: 404, description: 'PersonasDirectoresPosgrados not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePersonasDirectoresPosgradosDto
  ): Promise<PersonasDirectoresPosgrados> {
    return await this.personasDirectoresPosgradosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a personas_directores_posgrados' })
  @ApiResponse({ status: 204, description: 'The personas_directores_posgrados has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PersonasDirectoresPosgrados not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.personasDirectoresPosgradosService.remove(id);
  }
}