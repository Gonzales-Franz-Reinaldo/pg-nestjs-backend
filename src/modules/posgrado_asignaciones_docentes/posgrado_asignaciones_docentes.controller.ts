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
import { PosgradoAsignacionesDocentesService } from './posgrado_asignaciones_docentes.service';
import { CreatePosgradoAsignacionesDocentesDto } from './dto/create-posgrado_asignaciones_docentes.dto';
import { UpdatePosgradoAsignacionesDocentesDto } from './dto/update-posgrado_asignaciones_docentes.dto';
import { PosgradoAsignacionesDocentes } from './entities/posgrado_asignaciones_docentes.entity';

@ApiTags('posgrado_asignaciones_docentes')
@Controller('posgrado_asignaciones_docentes')
export class PosgradoAsignacionesDocentesController {
  constructor(private readonly posgradoAsignacionesDocentesService: PosgradoAsignacionesDocentesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new posgrado_asignaciones_docentes' })
  @ApiResponse({ status: 201, description: 'The posgrado_asignaciones_docentes has been successfully created.', type: PosgradoAsignacionesDocentes })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePosgradoAsignacionesDocentesDto): Promise<PosgradoAsignacionesDocentes> {
    return await this.posgradoAsignacionesDocentesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all posgrado_asignaciones_docentes records' })
  @ApiResponse({ status: 200, description: 'List of all posgrado_asignaciones_docentes records.', type: [PosgradoAsignacionesDocentes] })
  async findAll(): Promise<PosgradoAsignacionesDocentes[]> {
    return await this.posgradoAsignacionesDocentesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a posgrado_asignaciones_docentes by id' })
  @ApiResponse({ status: 200, description: 'The posgrado_asignaciones_docentes record.', type: PosgradoAsignacionesDocentes })
  @ApiResponse({ status: 404, description: 'PosgradoAsignacionesDocentes not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PosgradoAsignacionesDocentes> {
    return await this.posgradoAsignacionesDocentesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a posgrado_asignaciones_docentes' })
  @ApiResponse({ status: 200, description: 'The posgrado_asignaciones_docentes has been successfully updated.', type: PosgradoAsignacionesDocentes })
  @ApiResponse({ status: 404, description: 'PosgradoAsignacionesDocentes not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePosgradoAsignacionesDocentesDto
  ): Promise<PosgradoAsignacionesDocentes> {
    return await this.posgradoAsignacionesDocentesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a posgrado_asignaciones_docentes' })
  @ApiResponse({ status: 204, description: 'The posgrado_asignaciones_docentes has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PosgradoAsignacionesDocentes not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.posgradoAsignacionesDocentesService.remove(id);
  }
}