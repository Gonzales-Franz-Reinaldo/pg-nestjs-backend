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
import { PosgradosContratosService } from './posgrados_contratos.service';
import { CreatePosgradosContratosDto } from './dto/create-posgrados_contratos.dto';
import { UpdatePosgradosContratosDto } from './dto/update-posgrados_contratos.dto';
import { PosgradosContratos } from './entities/posgrados_contratos.entity';

@ApiTags('posgrados_contratos')
@Controller('posgrados_contratos')
export class PosgradosContratosController {
  constructor(private readonly posgradosContratosService: PosgradosContratosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new posgrados_contratos' })
  @ApiResponse({ status: 201, description: 'The posgrados_contratos has been successfully created.', type: PosgradosContratos })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePosgradosContratosDto): Promise<PosgradosContratos> {
    return await this.posgradosContratosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all posgrados_contratos records' })
  @ApiResponse({ status: 200, description: 'List of all posgrados_contratos records.', type: [PosgradosContratos] })
  async findAll(): Promise<PosgradosContratos[]> {
    return await this.posgradosContratosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a posgrados_contratos by id' })
  @ApiResponse({ status: 200, description: 'The posgrados_contratos record.', type: PosgradosContratos })
  @ApiResponse({ status: 404, description: 'PosgradosContratos not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PosgradosContratos> {
    return await this.posgradosContratosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a posgrados_contratos' })
  @ApiResponse({ status: 200, description: 'The posgrados_contratos has been successfully updated.', type: PosgradosContratos })
  @ApiResponse({ status: 404, description: 'PosgradosContratos not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePosgradosContratosDto
  ): Promise<PosgradosContratos> {
    return await this.posgradosContratosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a posgrados_contratos' })
  @ApiResponse({ status: 204, description: 'The posgrados_contratos has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PosgradosContratos not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.posgradosContratosService.remove(id);
  }
}