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
import { PisosBloquesService } from './pisos_bloques.service';
import { CreatePisosBloquesDto } from './dto/create-pisos_bloques.dto';
import { UpdatePisosBloquesDto } from './dto/update-pisos_bloques.dto';
import { PisosBloques } from './entities/pisos_bloques.entity';

@ApiTags('pisos_bloques')
@Controller('pisos_bloques')
export class PisosBloquesController {
  constructor(private readonly pisosBloquesService: PisosBloquesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new pisos_bloques' })
  @ApiResponse({ status: 201, description: 'The pisos_bloques has been successfully created.', type: PisosBloques })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePisosBloquesDto): Promise<PisosBloques> {
    return await this.pisosBloquesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all pisos_bloques records' })
  @ApiResponse({ status: 200, description: 'List of all pisos_bloques records.', type: [PisosBloques] })
  async findAll(): Promise<PisosBloques[]> {
    return await this.pisosBloquesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a pisos_bloques by id' })
  @ApiResponse({ status: 200, description: 'The pisos_bloques record.', type: PisosBloques })
  @ApiResponse({ status: 404, description: 'PisosBloques not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PisosBloques> {
    return await this.pisosBloquesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a pisos_bloques' })
  @ApiResponse({ status: 200, description: 'The pisos_bloques has been successfully updated.', type: PisosBloques })
  @ApiResponse({ status: 404, description: 'PisosBloques not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePisosBloquesDto
  ): Promise<PisosBloques> {
    return await this.pisosBloquesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a pisos_bloques' })
  @ApiResponse({ status: 204, description: 'The pisos_bloques has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PisosBloques not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.pisosBloquesService.remove(id);
  }
}