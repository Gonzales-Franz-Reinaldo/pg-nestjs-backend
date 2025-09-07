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
import { PosgradosContratosDetallesDesgloseService } from './posgrados_contratos_detalles_desglose.service';
import { CreatePosgradosContratosDetallesDesgloseDto } from './dto/create-posgrados_contratos_detalles_desglose.dto';
import { UpdatePosgradosContratosDetallesDesgloseDto } from './dto/update-posgrados_contratos_detalles_desglose.dto';
import { PosgradosContratosDetallesDesglose } from './entities/posgrados_contratos_detalles_desglose.entity';

@ApiTags('posgrados_contratos_detalles_desglose')
@Controller('posgrados_contratos_detalles_desglose')
export class PosgradosContratosDetallesDesgloseController {
  constructor(private readonly posgradosContratosDetallesDesgloseService: PosgradosContratosDetallesDesgloseService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new posgrados_contratos_detalles_desglose' })
  @ApiResponse({ status: 201, description: 'The posgrados_contratos_detalles_desglose has been successfully created.', type: PosgradosContratosDetallesDesglose })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePosgradosContratosDetallesDesgloseDto): Promise<PosgradosContratosDetallesDesglose> {
    return await this.posgradosContratosDetallesDesgloseService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all posgrados_contratos_detalles_desglose records' })
  @ApiResponse({ status: 200, description: 'List of all posgrados_contratos_detalles_desglose records.', type: [PosgradosContratosDetallesDesglose] })
  async findAll(): Promise<PosgradosContratosDetallesDesglose[]> {
    return await this.posgradosContratosDetallesDesgloseService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a posgrados_contratos_detalles_desglose by id' })
  @ApiResponse({ status: 200, description: 'The posgrados_contratos_detalles_desglose record.', type: PosgradosContratosDetallesDesglose })
  @ApiResponse({ status: 404, description: 'PosgradosContratosDetallesDesglose not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PosgradosContratosDetallesDesglose> {
    return await this.posgradosContratosDetallesDesgloseService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a posgrados_contratos_detalles_desglose' })
  @ApiResponse({ status: 200, description: 'The posgrados_contratos_detalles_desglose has been successfully updated.', type: PosgradosContratosDetallesDesglose })
  @ApiResponse({ status: 404, description: 'PosgradosContratosDetallesDesglose not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePosgradosContratosDetallesDesgloseDto
  ): Promise<PosgradosContratosDetallesDesglose> {
    return await this.posgradosContratosDetallesDesgloseService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a posgrados_contratos_detalles_desglose' })
  @ApiResponse({ status: 204, description: 'The posgrados_contratos_detalles_desglose has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PosgradosContratosDetallesDesglose not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.posgradosContratosDetallesDesgloseService.remove(id);
  }
}