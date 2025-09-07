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
import { CarrerasService } from './carreras.service';
import { CreateCarrerasDto } from './dto/create-carreras.dto';
import { UpdateCarrerasDto } from './dto/update-carreras.dto';
import { Carreras } from './entities/carreras.entity';

@ApiTags('carreras')
@Controller('carreras')
export class CarrerasController {
  constructor(private readonly carrerasService: CarrerasService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new carreras' })
  @ApiResponse({ status: 201, description: 'The carreras has been successfully created.', type: Carreras })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateCarrerasDto): Promise<Carreras> {
    return await this.carrerasService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all carreras records' })
  @ApiResponse({ status: 200, description: 'List of all carreras records.', type: [Carreras] })
  async findAll(): Promise<Carreras[]> {
    return await this.carrerasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a carreras by id' })
  @ApiResponse({ status: 200, description: 'The carreras record.', type: Carreras })
  @ApiResponse({ status: 404, description: 'Carreras not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Carreras> {
    return await this.carrerasService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a carreras' })
  @ApiResponse({ status: 200, description: 'The carreras has been successfully updated.', type: Carreras })
  @ApiResponse({ status: 404, description: 'Carreras not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateCarrerasDto
  ): Promise<Carreras> {
    return await this.carrerasService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a carreras' })
  @ApiResponse({ status: 204, description: 'The carreras has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Carreras not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.carrerasService.remove(id);
  }
}