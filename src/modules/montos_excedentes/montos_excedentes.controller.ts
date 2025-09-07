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
import { MontosExcedentesService } from './montos_excedentes.service';
import { CreateMontosExcedentesDto } from './dto/create-montos_excedentes.dto';
import { UpdateMontosExcedentesDto } from './dto/update-montos_excedentes.dto';
import { MontosExcedentes } from './entities/montos_excedentes.entity';

@ApiTags('montos_excedentes')
@Controller('montos_excedentes')
export class MontosExcedentesController {
  constructor(private readonly montosExcedentesService: MontosExcedentesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new montos_excedentes' })
  @ApiResponse({ status: 201, description: 'The montos_excedentes has been successfully created.', type: MontosExcedentes })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateMontosExcedentesDto): Promise<MontosExcedentes> {
    return await this.montosExcedentesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all montos_excedentes records' })
  @ApiResponse({ status: 200, description: 'List of all montos_excedentes records.', type: [MontosExcedentes] })
  async findAll(): Promise<MontosExcedentes[]> {
    return await this.montosExcedentesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a montos_excedentes by id' })
  @ApiResponse({ status: 200, description: 'The montos_excedentes record.', type: MontosExcedentes })
  @ApiResponse({ status: 404, description: 'MontosExcedentes not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<MontosExcedentes> {
    return await this.montosExcedentesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a montos_excedentes' })
  @ApiResponse({ status: 200, description: 'The montos_excedentes has been successfully updated.', type: MontosExcedentes })
  @ApiResponse({ status: 404, description: 'MontosExcedentes not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateMontosExcedentesDto
  ): Promise<MontosExcedentes> {
    return await this.montosExcedentesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a montos_excedentes' })
  @ApiResponse({ status: 204, description: 'The montos_excedentes has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'MontosExcedentes not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.montosExcedentesService.remove(id);
  }
}