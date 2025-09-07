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
import { PosgradosContratosDetallesService } from './posgrados_contratos_detalles.service';
import { CreatePosgradosContratosDetallesDto } from './dto/create-posgrados_contratos_detalles.dto';
import { UpdatePosgradosContratosDetallesDto } from './dto/update-posgrados_contratos_detalles.dto';
import { PosgradosContratosDetalles } from './entities/posgrados_contratos_detalles.entity';

@ApiTags('posgrados_contratos_detalles')
@Controller('posgrados_contratos_detalles')
export class PosgradosContratosDetallesController {
  constructor(private readonly posgradosContratosDetallesService: PosgradosContratosDetallesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new posgrados_contratos_detalles' })
  @ApiResponse({ status: 201, description: 'The posgrados_contratos_detalles has been successfully created.', type: PosgradosContratosDetalles })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePosgradosContratosDetallesDto): Promise<PosgradosContratosDetalles> {
    return await this.posgradosContratosDetallesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all posgrados_contratos_detalles records' })
  @ApiResponse({ status: 200, description: 'List of all posgrados_contratos_detalles records.', type: [PosgradosContratosDetalles] })
  async findAll(): Promise<PosgradosContratosDetalles[]> {
    return await this.posgradosContratosDetallesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a posgrados_contratos_detalles by id' })
  @ApiResponse({ status: 200, description: 'The posgrados_contratos_detalles record.', type: PosgradosContratosDetalles })
  @ApiResponse({ status: 404, description: 'PosgradosContratosDetalles not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PosgradosContratosDetalles> {
    return await this.posgradosContratosDetallesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a posgrados_contratos_detalles' })
  @ApiResponse({ status: 200, description: 'The posgrados_contratos_detalles has been successfully updated.', type: PosgradosContratosDetalles })
  @ApiResponse({ status: 404, description: 'PosgradosContratosDetalles not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePosgradosContratosDetallesDto
  ): Promise<PosgradosContratosDetalles> {
    return await this.posgradosContratosDetallesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a posgrados_contratos_detalles' })
  @ApiResponse({ status: 204, description: 'The posgrados_contratos_detalles has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PosgradosContratosDetalles not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.posgradosContratosDetallesService.remove(id);
  }
}