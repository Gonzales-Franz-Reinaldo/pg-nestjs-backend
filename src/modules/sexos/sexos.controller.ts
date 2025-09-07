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
import { SexosService } from './sexos.service';
import { CreateSexosDto } from './dto/create-sexos.dto';
import { UpdateSexosDto } from './dto/update-sexos.dto';
import { Sexos } from './entities/sexos.entity';

@ApiTags('sexos')
@Controller('sexos')
export class SexosController {
  constructor(private readonly sexosService: SexosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new sexos' })
  @ApiResponse({ status: 201, description: 'The sexos has been successfully created.', type: Sexos })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateSexosDto): Promise<Sexos> {
    return await this.sexosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all sexos records' })
  @ApiResponse({ status: 200, description: 'List of all sexos records.', type: [Sexos] })
  async findAll(): Promise<Sexos[]> {
    return await this.sexosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a sexos by id' })
  @ApiResponse({ status: 200, description: 'The sexos record.', type: Sexos })
  @ApiResponse({ status: 404, description: 'Sexos not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Sexos> {
    return await this.sexosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a sexos' })
  @ApiResponse({ status: 200, description: 'The sexos has been successfully updated.', type: Sexos })
  @ApiResponse({ status: 404, description: 'Sexos not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateSexosDto
  ): Promise<Sexos> {
    return await this.sexosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a sexos' })
  @ApiResponse({ status: 204, description: 'The sexos has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Sexos not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.sexosService.remove(id);
  }
}