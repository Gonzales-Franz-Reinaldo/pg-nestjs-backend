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
import { DepartamentosService } from './departamentos.service';
import { CreateDepartamentosDto } from './dto/create-departamentos.dto';
import { UpdateDepartamentosDto } from './dto/update-departamentos.dto';
import { Departamentos } from './entities/departamentos.entity';

@ApiTags('departamentos')
@Controller('departamentos')
export class DepartamentosController {
  constructor(private readonly departamentosService: DepartamentosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new departamentos' })
  @ApiResponse({ status: 201, description: 'The departamentos has been successfully created.', type: Departamentos })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateDepartamentosDto): Promise<Departamentos> {
    return await this.departamentosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all departamentos records' })
  @ApiResponse({ status: 200, description: 'List of all departamentos records.', type: [Departamentos] })
  async findAll(): Promise<Departamentos[]> {
    return await this.departamentosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a departamentos by id' })
  @ApiResponse({ status: 200, description: 'The departamentos record.', type: Departamentos })
  @ApiResponse({ status: 404, description: 'Departamentos not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Departamentos> {
    return await this.departamentosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a departamentos' })
  @ApiResponse({ status: 200, description: 'The departamentos has been successfully updated.', type: Departamentos })
  @ApiResponse({ status: 404, description: 'Departamentos not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateDepartamentosDto
  ): Promise<Departamentos> {
    return await this.departamentosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a departamentos' })
  @ApiResponse({ status: 204, description: 'The departamentos has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Departamentos not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.departamentosService.remove(id);
  }
}