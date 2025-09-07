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
import { TiposEvaluacionesNotasService } from './tipos_evaluaciones_notas.service';
import { CreateTiposEvaluacionesNotasDto } from './dto/create-tipos_evaluaciones_notas.dto';
import { UpdateTiposEvaluacionesNotasDto } from './dto/update-tipos_evaluaciones_notas.dto';
import { TiposEvaluacionesNotas } from './entities/tipos_evaluaciones_notas.entity';

@ApiTags('tipos_evaluaciones_notas')
@Controller('tipos_evaluaciones_notas')
export class TiposEvaluacionesNotasController {
  constructor(private readonly tiposEvaluacionesNotasService: TiposEvaluacionesNotasService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new tipos_evaluaciones_notas' })
  @ApiResponse({ status: 201, description: 'The tipos_evaluaciones_notas has been successfully created.', type: TiposEvaluacionesNotas })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateTiposEvaluacionesNotasDto): Promise<TiposEvaluacionesNotas> {
    return await this.tiposEvaluacionesNotasService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all tipos_evaluaciones_notas records' })
  @ApiResponse({ status: 200, description: 'List of all tipos_evaluaciones_notas records.', type: [TiposEvaluacionesNotas] })
  async findAll(): Promise<TiposEvaluacionesNotas[]> {
    return await this.tiposEvaluacionesNotasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a tipos_evaluaciones_notas by id' })
  @ApiResponse({ status: 200, description: 'The tipos_evaluaciones_notas record.', type: TiposEvaluacionesNotas })
  @ApiResponse({ status: 404, description: 'TiposEvaluacionesNotas not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<TiposEvaluacionesNotas> {
    return await this.tiposEvaluacionesNotasService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a tipos_evaluaciones_notas' })
  @ApiResponse({ status: 200, description: 'The tipos_evaluaciones_notas has been successfully updated.', type: TiposEvaluacionesNotas })
  @ApiResponse({ status: 404, description: 'TiposEvaluacionesNotas not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateTiposEvaluacionesNotasDto
  ): Promise<TiposEvaluacionesNotas> {
    return await this.tiposEvaluacionesNotasService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a tipos_evaluaciones_notas' })
  @ApiResponse({ status: 204, description: 'The tipos_evaluaciones_notas has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'TiposEvaluacionesNotas not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.tiposEvaluacionesNotasService.remove(id);
  }
}