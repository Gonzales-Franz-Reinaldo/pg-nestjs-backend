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
import { UniversidadesService } from './universidades.service';
import { CreateUniversidadesDto } from './dto/create-universidades.dto';
import { UpdateUniversidadesDto } from './dto/update-universidades.dto';
import { Universidades } from './entities/universidades.entity';

@ApiTags('universidades')
@Controller('universidades')
export class UniversidadesController {
  constructor(private readonly universidadesService: UniversidadesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new universidades' })
  @ApiResponse({ status: 201, description: 'The universidades has been successfully created.', type: Universidades })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateUniversidadesDto): Promise<Universidades> {
    return await this.universidadesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all universidades records' })
  @ApiResponse({ status: 200, description: 'List of all universidades records.', type: [Universidades] })
  async findAll(): Promise<Universidades[]> {
    return await this.universidadesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a universidades by id' })
  @ApiResponse({ status: 200, description: 'The universidades record.', type: Universidades })
  @ApiResponse({ status: 404, description: 'Universidades not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Universidades> {
    return await this.universidadesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a universidades' })
  @ApiResponse({ status: 200, description: 'The universidades has been successfully updated.', type: Universidades })
  @ApiResponse({ status: 404, description: 'Universidades not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateUniversidadesDto
  ): Promise<Universidades> {
    return await this.universidadesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a universidades' })
  @ApiResponse({ status: 204, description: 'The universidades has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Universidades not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.universidadesService.remove(id);
  }
}