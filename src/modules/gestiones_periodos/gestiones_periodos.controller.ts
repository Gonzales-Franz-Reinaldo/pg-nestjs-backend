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
import { GestionesPeriodosService } from './gestiones_periodos.service';
import { CreateGestionesPeriodosDto } from './dto/create-gestiones_periodos.dto';
import { UpdateGestionesPeriodosDto } from './dto/update-gestiones_periodos.dto';
import { GestionesPeriodos } from './entities/gestiones_periodos.entity';

@ApiTags('gestiones_periodos')
@Controller('gestiones_periodos')
export class GestionesPeriodosController {
  constructor(private readonly gestionesPeriodosService: GestionesPeriodosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new gestiones_periodos' })
  @ApiResponse({ status: 201, description: 'The gestiones_periodos has been successfully created.', type: GestionesPeriodos })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateGestionesPeriodosDto): Promise<GestionesPeriodos> {
    return await this.gestionesPeriodosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all gestiones_periodos records' })
  @ApiResponse({ status: 200, description: 'List of all gestiones_periodos records.', type: [GestionesPeriodos] })
  async findAll(): Promise<GestionesPeriodos[]> {
    return await this.gestionesPeriodosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a gestiones_periodos by id' })
  @ApiResponse({ status: 200, description: 'The gestiones_periodos record.', type: GestionesPeriodos })
  @ApiResponse({ status: 404, description: 'GestionesPeriodos not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<GestionesPeriodos> {
    return await this.gestionesPeriodosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a gestiones_periodos' })
  @ApiResponse({ status: 200, description: 'The gestiones_periodos has been successfully updated.', type: GestionesPeriodos })
  @ApiResponse({ status: 404, description: 'GestionesPeriodos not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateGestionesPeriodosDto
  ): Promise<GestionesPeriodos> {
    return await this.gestionesPeriodosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a gestiones_periodos' })
  @ApiResponse({ status: 204, description: 'The gestiones_periodos has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'GestionesPeriodos not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.gestionesPeriodosService.remove(id);
  }
}