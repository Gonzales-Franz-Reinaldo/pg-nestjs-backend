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
import { PersonasDirectoresCarrerasService } from './personas_directores_carreras.service';
import { CreatePersonasDirectoresCarrerasDto } from './dto/create-personas_directores_carreras.dto';
import { UpdatePersonasDirectoresCarrerasDto } from './dto/update-personas_directores_carreras.dto';
import { PersonasDirectoresCarreras } from './entities/personas_directores_carreras.entity';

@ApiTags('personas_directores_carreras')
@Controller('personas_directores_carreras')
export class PersonasDirectoresCarrerasController {
  constructor(private readonly personasDirectoresCarrerasService: PersonasDirectoresCarrerasService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new personas_directores_carreras' })
  @ApiResponse({ status: 201, description: 'The personas_directores_carreras has been successfully created.', type: PersonasDirectoresCarreras })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePersonasDirectoresCarrerasDto): Promise<PersonasDirectoresCarreras> {
    return await this.personasDirectoresCarrerasService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all personas_directores_carreras records' })
  @ApiResponse({ status: 200, description: 'List of all personas_directores_carreras records.', type: [PersonasDirectoresCarreras] })
  async findAll(): Promise<PersonasDirectoresCarreras[]> {
    return await this.personasDirectoresCarrerasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a personas_directores_carreras by id' })
  @ApiResponse({ status: 200, description: 'The personas_directores_carreras record.', type: PersonasDirectoresCarreras })
  @ApiResponse({ status: 404, description: 'PersonasDirectoresCarreras not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PersonasDirectoresCarreras> {
    return await this.personasDirectoresCarrerasService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a personas_directores_carreras' })
  @ApiResponse({ status: 200, description: 'The personas_directores_carreras has been successfully updated.', type: PersonasDirectoresCarreras })
  @ApiResponse({ status: 404, description: 'PersonasDirectoresCarreras not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePersonasDirectoresCarrerasDto
  ): Promise<PersonasDirectoresCarreras> {
    return await this.personasDirectoresCarrerasService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a personas_directores_carreras' })
  @ApiResponse({ status: 204, description: 'The personas_directores_carreras has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PersonasDirectoresCarreras not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.personasDirectoresCarrerasService.remove(id);
  }
}