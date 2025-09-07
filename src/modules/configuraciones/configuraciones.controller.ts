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
import { ConfiguracionesService } from './configuraciones.service';
import { CreateConfiguracionesDto } from './dto/create-configuraciones.dto';
import { UpdateConfiguracionesDto } from './dto/update-configuraciones.dto';
import { Configuraciones } from './entities/configuraciones.entity';

@ApiTags('configuraciones')
@Controller('configuraciones')
export class ConfiguracionesController {
  constructor(private readonly configuracionesService: ConfiguracionesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new configuraciones' })
  @ApiResponse({ status: 201, description: 'The configuraciones has been successfully created.', type: Configuraciones })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateConfiguracionesDto): Promise<Configuraciones> {
    return await this.configuracionesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all configuraciones records' })
  @ApiResponse({ status: 200, description: 'List of all configuraciones records.', type: [Configuraciones] })
  async findAll(): Promise<Configuraciones[]> {
    return await this.configuracionesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a configuraciones by id' })
  @ApiResponse({ status: 200, description: 'The configuraciones record.', type: Configuraciones })
  @ApiResponse({ status: 404, description: 'Configuraciones not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Configuraciones> {
    return await this.configuracionesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a configuraciones' })
  @ApiResponse({ status: 200, description: 'The configuraciones has been successfully updated.', type: Configuraciones })
  @ApiResponse({ status: 404, description: 'Configuraciones not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateConfiguracionesDto
  ): Promise<Configuraciones> {
    return await this.configuracionesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a configuraciones' })
  @ApiResponse({ status: 204, description: 'The configuraciones has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Configuraciones not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.configuracionesService.remove(id);
  }
}