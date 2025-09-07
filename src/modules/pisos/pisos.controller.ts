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
import { PisosService } from './pisos.service';
import { CreatePisosDto } from './dto/create-pisos.dto';
import { UpdatePisosDto } from './dto/update-pisos.dto';
import { Pisos } from './entities/pisos.entity';

@ApiTags('pisos')
@Controller('pisos')
export class PisosController {
  constructor(private readonly pisosService: PisosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new pisos' })
  @ApiResponse({ status: 201, description: 'The pisos has been successfully created.', type: Pisos })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePisosDto): Promise<Pisos> {
    return await this.pisosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all pisos records' })
  @ApiResponse({ status: 200, description: 'List of all pisos records.', type: [Pisos] })
  async findAll(): Promise<Pisos[]> {
    return await this.pisosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a pisos by id' })
  @ApiResponse({ status: 200, description: 'The pisos record.', type: Pisos })
  @ApiResponse({ status: 404, description: 'Pisos not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Pisos> {
    return await this.pisosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a pisos' })
  @ApiResponse({ status: 200, description: 'The pisos has been successfully updated.', type: Pisos })
  @ApiResponse({ status: 404, description: 'Pisos not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePisosDto
  ): Promise<Pisos> {
    return await this.pisosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a pisos' })
  @ApiResponse({ status: 204, description: 'The pisos has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Pisos not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.pisosService.remove(id);
  }
}