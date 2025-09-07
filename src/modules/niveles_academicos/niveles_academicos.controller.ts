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
import { NivelesAcademicosService } from './niveles_academicos.service';
import { CreateNivelesAcademicosDto } from './dto/create-niveles_academicos.dto';
import { UpdateNivelesAcademicosDto } from './dto/update-niveles_academicos.dto';
import { NivelesAcademicos } from './entities/niveles_academicos.entity';

@ApiTags('niveles_academicos')
@Controller('niveles_academicos')
export class NivelesAcademicosController {
  constructor(private readonly nivelesAcademicosService: NivelesAcademicosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new niveles_academicos' })
  @ApiResponse({ status: 201, description: 'The niveles_academicos has been successfully created.', type: NivelesAcademicos })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateNivelesAcademicosDto): Promise<NivelesAcademicos> {
    return await this.nivelesAcademicosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all niveles_academicos records' })
  @ApiResponse({ status: 200, description: 'List of all niveles_academicos records.', type: [NivelesAcademicos] })
  async findAll(): Promise<NivelesAcademicos[]> {
    return await this.nivelesAcademicosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a niveles_academicos by id' })
  @ApiResponse({ status: 200, description: 'The niveles_academicos record.', type: NivelesAcademicos })
  @ApiResponse({ status: 404, description: 'NivelesAcademicos not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<NivelesAcademicos> {
    return await this.nivelesAcademicosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a niveles_academicos' })
  @ApiResponse({ status: 200, description: 'The niveles_academicos has been successfully updated.', type: NivelesAcademicos })
  @ApiResponse({ status: 404, description: 'NivelesAcademicos not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateNivelesAcademicosDto
  ): Promise<NivelesAcademicos> {
    return await this.nivelesAcademicosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a niveles_academicos' })
  @ApiResponse({ status: 204, description: 'The niveles_academicos has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'NivelesAcademicos not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.nivelesAcademicosService.remove(id);
  }
}