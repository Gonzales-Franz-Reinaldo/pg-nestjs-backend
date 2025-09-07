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
import { PosgradoAsignacionesHorariosService } from './posgrado_asignaciones_horarios.service';
import { CreatePosgradoAsignacionesHorariosDto } from './dto/create-posgrado_asignaciones_horarios.dto';
import { UpdatePosgradoAsignacionesHorariosDto } from './dto/update-posgrado_asignaciones_horarios.dto';
import { PosgradoAsignacionesHorarios } from './entities/posgrado_asignaciones_horarios.entity';

@ApiTags('posgrado_asignaciones_horarios')
@Controller('posgrado_asignaciones_horarios')
export class PosgradoAsignacionesHorariosController {
  constructor(private readonly posgradoAsignacionesHorariosService: PosgradoAsignacionesHorariosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new posgrado_asignaciones_horarios' })
  @ApiResponse({ status: 201, description: 'The posgrado_asignaciones_horarios has been successfully created.', type: PosgradoAsignacionesHorarios })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePosgradoAsignacionesHorariosDto): Promise<PosgradoAsignacionesHorarios> {
    return await this.posgradoAsignacionesHorariosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all posgrado_asignaciones_horarios records' })
  @ApiResponse({ status: 200, description: 'List of all posgrado_asignaciones_horarios records.', type: [PosgradoAsignacionesHorarios] })
  async findAll(): Promise<PosgradoAsignacionesHorarios[]> {
    return await this.posgradoAsignacionesHorariosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a posgrado_asignaciones_horarios by id' })
  @ApiResponse({ status: 200, description: 'The posgrado_asignaciones_horarios record.', type: PosgradoAsignacionesHorarios })
  @ApiResponse({ status: 404, description: 'PosgradoAsignacionesHorarios not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PosgradoAsignacionesHorarios> {
    return await this.posgradoAsignacionesHorariosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a posgrado_asignaciones_horarios' })
  @ApiResponse({ status: 200, description: 'The posgrado_asignaciones_horarios has been successfully updated.', type: PosgradoAsignacionesHorarios })
  @ApiResponse({ status: 404, description: 'PosgradoAsignacionesHorarios not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePosgradoAsignacionesHorariosDto
  ): Promise<PosgradoAsignacionesHorarios> {
    return await this.posgradoAsignacionesHorariosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a posgrado_asignaciones_horarios' })
  @ApiResponse({ status: 204, description: 'The posgrado_asignaciones_horarios has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PosgradoAsignacionesHorarios not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.posgradoAsignacionesHorariosService.remove(id);
  }
}