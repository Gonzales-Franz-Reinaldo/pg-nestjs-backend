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
import { PosgradoCalificacionesService } from './posgrado_calificaciones.service';
import { CreatePosgradoCalificacionesDto } from './dto/create-posgrado_calificaciones.dto';
import { UpdatePosgradoCalificacionesDto } from './dto/update-posgrado_calificaciones.dto';
import { PosgradoCalificaciones } from './entities/posgrado_calificaciones.entity';

@ApiTags('posgrado_calificaciones')
@Controller('posgrado_calificaciones')
export class PosgradoCalificacionesController {
  constructor(private readonly posgradoCalificacionesService: PosgradoCalificacionesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new posgrado_calificaciones' })
  @ApiResponse({ status: 201, description: 'The posgrado_calificaciones has been successfully created.', type: PosgradoCalificaciones })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePosgradoCalificacionesDto): Promise<PosgradoCalificaciones> {
    return await this.posgradoCalificacionesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all posgrado_calificaciones records' })
  @ApiResponse({ status: 200, description: 'List of all posgrado_calificaciones records.', type: [PosgradoCalificaciones] })
  async findAll(): Promise<PosgradoCalificaciones[]> {
    return await this.posgradoCalificacionesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a posgrado_calificaciones by id' })
  @ApiResponse({ status: 200, description: 'The posgrado_calificaciones record.', type: PosgradoCalificaciones })
  @ApiResponse({ status: 404, description: 'PosgradoCalificaciones not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PosgradoCalificaciones> {
    return await this.posgradoCalificacionesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a posgrado_calificaciones' })
  @ApiResponse({ status: 200, description: 'The posgrado_calificaciones has been successfully updated.', type: PosgradoCalificaciones })
  @ApiResponse({ status: 404, description: 'PosgradoCalificaciones not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePosgradoCalificacionesDto
  ): Promise<PosgradoCalificaciones> {
    return await this.posgradoCalificacionesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a posgrado_calificaciones' })
  @ApiResponse({ status: 204, description: 'The posgrado_calificaciones has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PosgradoCalificaciones not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.posgradoCalificacionesService.remove(id);
  }
}