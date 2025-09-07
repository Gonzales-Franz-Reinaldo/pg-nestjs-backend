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
import { ModalidadesService } from './modalidades.service';
import { CreateModalidadesDto } from './dto/create-modalidades.dto';
import { UpdateModalidadesDto } from './dto/update-modalidades.dto';
import { Modalidades } from './entities/modalidades.entity';

@ApiTags('modalidades')
@Controller('modalidades')
export class ModalidadesController {
  constructor(private readonly modalidadesService: ModalidadesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new modalidades' })
  @ApiResponse({ status: 201, description: 'The modalidades has been successfully created.', type: Modalidades })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateModalidadesDto): Promise<Modalidades> {
    return await this.modalidadesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all modalidades records' })
  @ApiResponse({ status: 200, description: 'List of all modalidades records.', type: [Modalidades] })
  async findAll(): Promise<Modalidades[]> {
    return await this.modalidadesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a modalidades by id' })
  @ApiResponse({ status: 200, description: 'The modalidades record.', type: Modalidades })
  @ApiResponse({ status: 404, description: 'Modalidades not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Modalidades> {
    return await this.modalidadesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a modalidades' })
  @ApiResponse({ status: 200, description: 'The modalidades has been successfully updated.', type: Modalidades })
  @ApiResponse({ status: 404, description: 'Modalidades not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateModalidadesDto
  ): Promise<Modalidades> {
    return await this.modalidadesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a modalidades' })
  @ApiResponse({ status: 204, description: 'The modalidades has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Modalidades not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.modalidadesService.remove(id);
  }
}