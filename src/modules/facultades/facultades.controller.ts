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
import { FacultadesService } from './facultades.service';
import { CreateFacultadesDto } from './dto/create-facultades.dto';
import { UpdateFacultadesDto } from './dto/update-facultades.dto';
import { Facultades } from './entities/facultades.entity';

@ApiTags('facultades')
@Controller('facultades')
export class FacultadesController {
  constructor(private readonly facultadesService: FacultadesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new facultades' })
  @ApiResponse({ status: 201, description: 'The facultades has been successfully created.', type: Facultades })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateFacultadesDto): Promise<Facultades> {
    return await this.facultadesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all facultades records' })
  @ApiResponse({ status: 200, description: 'List of all facultades records.', type: [Facultades] })
  async findAll(): Promise<Facultades[]> {
    return await this.facultadesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a facultades by id' })
  @ApiResponse({ status: 200, description: 'The facultades record.', type: Facultades })
  @ApiResponse({ status: 404, description: 'Facultades not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Facultades> {
    return await this.facultadesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a facultades' })
  @ApiResponse({ status: 200, description: 'The facultades has been successfully updated.', type: Facultades })
  @ApiResponse({ status: 404, description: 'Facultades not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateFacultadesDto
  ): Promise<Facultades> {
    return await this.facultadesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a facultades' })
  @ApiResponse({ status: 204, description: 'The facultades has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Facultades not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.facultadesService.remove(id);
  }
}