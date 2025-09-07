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
import { LocalidadesService } from './localidades.service';
import { CreateLocalidadesDto } from './dto/create-localidades.dto';
import { UpdateLocalidadesDto } from './dto/update-localidades.dto';
import { Localidades } from './entities/localidades.entity';

@ApiTags('localidades')
@Controller('localidades')
export class LocalidadesController {
  constructor(private readonly localidadesService: LocalidadesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new localidades' })
  @ApiResponse({ status: 201, description: 'The localidades has been successfully created.', type: Localidades })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateLocalidadesDto): Promise<Localidades> {
    return await this.localidadesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all localidades records' })
  @ApiResponse({ status: 200, description: 'List of all localidades records.', type: [Localidades] })
  async findAll(): Promise<Localidades[]> {
    return await this.localidadesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a localidades by id' })
  @ApiResponse({ status: 200, description: 'The localidades record.', type: Localidades })
  @ApiResponse({ status: 404, description: 'Localidades not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Localidades> {
    return await this.localidadesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a localidades' })
  @ApiResponse({ status: 200, description: 'The localidades has been successfully updated.', type: Localidades })
  @ApiResponse({ status: 404, description: 'Localidades not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateLocalidadesDto
  ): Promise<Localidades> {
    return await this.localidadesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a localidades' })
  @ApiResponse({ status: 204, description: 'The localidades has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Localidades not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.localidadesService.remove(id);
  }
}