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
import { CarrerasNivelesAcademicosService } from './carreras_niveles_academicos.service';
import { CreateCarrerasNivelesAcademicosDto } from './dto/create-carreras_niveles_academicos.dto';
import { UpdateCarrerasNivelesAcademicosDto } from './dto/update-carreras_niveles_academicos.dto';
import { CarrerasNivelesAcademicos } from './entities/carreras_niveles_academicos.entity';

@ApiTags('carreras_niveles_academicos')
@Controller('carreras_niveles_academicos')
export class CarrerasNivelesAcademicosController {
  constructor(private readonly carrerasNivelesAcademicosService: CarrerasNivelesAcademicosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new carreras_niveles_academicos' })
  @ApiResponse({ status: 201, description: 'The carreras_niveles_academicos has been successfully created.', type: CarrerasNivelesAcademicos })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateCarrerasNivelesAcademicosDto): Promise<CarrerasNivelesAcademicos> {
    return await this.carrerasNivelesAcademicosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all carreras_niveles_academicos records' })
  @ApiResponse({ status: 200, description: 'List of all carreras_niveles_academicos records.', type: [CarrerasNivelesAcademicos] })
  async findAll(): Promise<CarrerasNivelesAcademicos[]> {
    return await this.carrerasNivelesAcademicosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a carreras_niveles_academicos by id' })
  @ApiResponse({ status: 200, description: 'The carreras_niveles_academicos record.', type: CarrerasNivelesAcademicos })
  @ApiResponse({ status: 404, description: 'CarrerasNivelesAcademicos not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<CarrerasNivelesAcademicos> {
    return await this.carrerasNivelesAcademicosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a carreras_niveles_academicos' })
  @ApiResponse({ status: 200, description: 'The carreras_niveles_academicos has been successfully updated.', type: CarrerasNivelesAcademicos })
  @ApiResponse({ status: 404, description: 'CarrerasNivelesAcademicos not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateCarrerasNivelesAcademicosDto
  ): Promise<CarrerasNivelesAcademicos> {
    return await this.carrerasNivelesAcademicosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a carreras_niveles_academicos' })
  @ApiResponse({ status: 204, description: 'The carreras_niveles_academicos has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'CarrerasNivelesAcademicos not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.carrerasNivelesAcademicosService.remove(id);
  }
}