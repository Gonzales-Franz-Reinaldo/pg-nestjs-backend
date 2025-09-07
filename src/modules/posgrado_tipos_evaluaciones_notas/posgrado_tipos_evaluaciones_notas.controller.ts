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
import { PosgradoTiposEvaluacionesNotasService } from './posgrado_tipos_evaluaciones_notas.service';
import { CreatePosgradoTiposEvaluacionesNotasDto } from './dto/create-posgrado_tipos_evaluaciones_notas.dto';
import { UpdatePosgradoTiposEvaluacionesNotasDto } from './dto/update-posgrado_tipos_evaluaciones_notas.dto';
import { PosgradoTiposEvaluacionesNotas } from './entities/posgrado_tipos_evaluaciones_notas.entity';

@ApiTags('posgrado_tipos_evaluaciones_notas')
@Controller('posgrado_tipos_evaluaciones_notas')
export class PosgradoTiposEvaluacionesNotasController {
  constructor(private readonly posgradoTiposEvaluacionesNotasService: PosgradoTiposEvaluacionesNotasService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new posgrado_tipos_evaluaciones_notas' })
  @ApiResponse({ status: 201, description: 'The posgrado_tipos_evaluaciones_notas has been successfully created.', type: PosgradoTiposEvaluacionesNotas })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePosgradoTiposEvaluacionesNotasDto): Promise<PosgradoTiposEvaluacionesNotas> {
    return await this.posgradoTiposEvaluacionesNotasService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all posgrado_tipos_evaluaciones_notas records' })
  @ApiResponse({ status: 200, description: 'List of all posgrado_tipos_evaluaciones_notas records.', type: [PosgradoTiposEvaluacionesNotas] })
  async findAll(): Promise<PosgradoTiposEvaluacionesNotas[]> {
    return await this.posgradoTiposEvaluacionesNotasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a posgrado_tipos_evaluaciones_notas by id' })
  @ApiResponse({ status: 200, description: 'The posgrado_tipos_evaluaciones_notas record.', type: PosgradoTiposEvaluacionesNotas })
  @ApiResponse({ status: 404, description: 'PosgradoTiposEvaluacionesNotas not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PosgradoTiposEvaluacionesNotas> {
    return await this.posgradoTiposEvaluacionesNotasService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a posgrado_tipos_evaluaciones_notas' })
  @ApiResponse({ status: 200, description: 'The posgrado_tipos_evaluaciones_notas has been successfully updated.', type: PosgradoTiposEvaluacionesNotas })
  @ApiResponse({ status: 404, description: 'PosgradoTiposEvaluacionesNotas not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePosgradoTiposEvaluacionesNotasDto
  ): Promise<PosgradoTiposEvaluacionesNotas> {
    return await this.posgradoTiposEvaluacionesNotasService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a posgrado_tipos_evaluaciones_notas' })
  @ApiResponse({ status: 204, description: 'The posgrado_tipos_evaluaciones_notas has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PosgradoTiposEvaluacionesNotas not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.posgradoTiposEvaluacionesNotasService.remove(id);
  }
}