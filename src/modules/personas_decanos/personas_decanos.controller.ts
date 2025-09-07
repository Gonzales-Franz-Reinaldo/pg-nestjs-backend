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
import { PersonasDecanosService } from './personas_decanos.service';
import { CreatePersonasDecanosDto } from './dto/create-personas_decanos.dto';
import { UpdatePersonasDecanosDto } from './dto/update-personas_decanos.dto';
import { PersonasDecanos } from './entities/personas_decanos.entity';

@ApiTags('personas_decanos')
@Controller('personas_decanos')
export class PersonasDecanosController {
  constructor(private readonly personasDecanosService: PersonasDecanosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new personas_decanos' })
  @ApiResponse({ status: 201, description: 'The personas_decanos has been successfully created.', type: PersonasDecanos })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePersonasDecanosDto): Promise<PersonasDecanos> {
    return await this.personasDecanosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all personas_decanos records' })
  @ApiResponse({ status: 200, description: 'List of all personas_decanos records.', type: [PersonasDecanos] })
  async findAll(): Promise<PersonasDecanos[]> {
    return await this.personasDecanosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a personas_decanos by id' })
  @ApiResponse({ status: 200, description: 'The personas_decanos record.', type: PersonasDecanos })
  @ApiResponse({ status: 404, description: 'PersonasDecanos not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PersonasDecanos> {
    return await this.personasDecanosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a personas_decanos' })
  @ApiResponse({ status: 200, description: 'The personas_decanos has been successfully updated.', type: PersonasDecanos })
  @ApiResponse({ status: 404, description: 'PersonasDecanos not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePersonasDecanosDto
  ): Promise<PersonasDecanos> {
    return await this.personasDecanosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a personas_decanos' })
  @ApiResponse({ status: 204, description: 'The personas_decanos has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PersonasDecanos not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.personasDecanosService.remove(id);
  }
}