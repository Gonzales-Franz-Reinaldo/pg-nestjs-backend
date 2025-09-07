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
import { FacultadesEdificiosService } from './facultades_edificios.service';
import { CreateFacultadesEdificiosDto } from './dto/create-facultades_edificios.dto';
import { UpdateFacultadesEdificiosDto } from './dto/update-facultades_edificios.dto';
import { FacultadesEdificios } from './entities/facultades_edificios.entity';

@ApiTags('facultades_edificios')
@Controller('facultades_edificios')
export class FacultadesEdificiosController {
  constructor(private readonly facultadesEdificiosService: FacultadesEdificiosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new facultades_edificios' })
  @ApiResponse({ status: 201, description: 'The facultades_edificios has been successfully created.', type: FacultadesEdificios })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateFacultadesEdificiosDto): Promise<FacultadesEdificios> {
    return await this.facultadesEdificiosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all facultades_edificios records' })
  @ApiResponse({ status: 200, description: 'List of all facultades_edificios records.', type: [FacultadesEdificios] })
  async findAll(): Promise<FacultadesEdificios[]> {
    return await this.facultadesEdificiosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a facultades_edificios by id' })
  @ApiResponse({ status: 200, description: 'The facultades_edificios record.', type: FacultadesEdificios })
  @ApiResponse({ status: 404, description: 'FacultadesEdificios not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<FacultadesEdificios> {
    return await this.facultadesEdificiosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a facultades_edificios' })
  @ApiResponse({ status: 200, description: 'The facultades_edificios has been successfully updated.', type: FacultadesEdificios })
  @ApiResponse({ status: 404, description: 'FacultadesEdificios not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateFacultadesEdificiosDto
  ): Promise<FacultadesEdificios> {
    return await this.facultadesEdificiosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a facultades_edificios' })
  @ApiResponse({ status: 204, description: 'The facultades_edificios has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'FacultadesEdificios not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.facultadesEdificiosService.remove(id);
  }
}