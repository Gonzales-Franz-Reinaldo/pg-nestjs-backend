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
import { TiposPersonasService } from './tipos_personas.service';
import { CreateTiposPersonasDto } from './dto/create-tipos_personas.dto';
import { UpdateTiposPersonasDto } from './dto/update-tipos_personas.dto';
import { TiposPersonas } from './entities/tipos_personas.entity';

@ApiTags('tipos_personas')
@Controller('tipos_personas')
export class TiposPersonasController {
  constructor(private readonly tiposPersonasService: TiposPersonasService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new tipos_personas' })
  @ApiResponse({ status: 201, description: 'The tipos_personas has been successfully created.', type: TiposPersonas })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateTiposPersonasDto): Promise<TiposPersonas> {
    return await this.tiposPersonasService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all tipos_personas records' })
  @ApiResponse({ status: 200, description: 'List of all tipos_personas records.', type: [TiposPersonas] })
  async findAll(): Promise<TiposPersonas[]> {
    return await this.tiposPersonasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a tipos_personas by id' })
  @ApiResponse({ status: 200, description: 'The tipos_personas record.', type: TiposPersonas })
  @ApiResponse({ status: 404, description: 'TiposPersonas not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<TiposPersonas> {
    return await this.tiposPersonasService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a tipos_personas' })
  @ApiResponse({ status: 200, description: 'The tipos_personas has been successfully updated.', type: TiposPersonas })
  @ApiResponse({ status: 404, description: 'TiposPersonas not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateTiposPersonasDto
  ): Promise<TiposPersonas> {
    return await this.tiposPersonasService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a tipos_personas' })
  @ApiResponse({ status: 204, description: 'The tipos_personas has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'TiposPersonas not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.tiposPersonasService.remove(id);
  }
}