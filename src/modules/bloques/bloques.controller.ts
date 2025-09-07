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
import { BloquesService } from './bloques.service';
import { CreateBloquesDto } from './dto/create-bloques.dto';
import { UpdateBloquesDto } from './dto/update-bloques.dto';
import { Bloques } from './entities/bloques.entity';

@ApiTags('bloques')
@Controller('bloques')
export class BloquesController {
  constructor(private readonly bloquesService: BloquesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new bloques' })
  @ApiResponse({ status: 201, description: 'The bloques has been successfully created.', type: Bloques })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateBloquesDto): Promise<Bloques> {
    return await this.bloquesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all bloques records' })
  @ApiResponse({ status: 200, description: 'List of all bloques records.', type: [Bloques] })
  async findAll(): Promise<Bloques[]> {
    return await this.bloquesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a bloques by id' })
  @ApiResponse({ status: 200, description: 'The bloques record.', type: Bloques })
  @ApiResponse({ status: 404, description: 'Bloques not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Bloques> {
    return await this.bloquesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a bloques' })
  @ApiResponse({ status: 200, description: 'The bloques has been successfully updated.', type: Bloques })
  @ApiResponse({ status: 404, description: 'Bloques not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateBloquesDto
  ): Promise<Bloques> {
    return await this.bloquesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a bloques' })
  @ApiResponse({ status: 204, description: 'The bloques has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Bloques not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.bloquesService.remove(id);
  }
}