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
import { PosgradosTransaccionesDetallesService } from './posgrados_transacciones_detalles.service';
import { CreatePosgradosTransaccionesDetallesDto } from './dto/create-posgrados_transacciones_detalles.dto';
import { UpdatePosgradosTransaccionesDetallesDto } from './dto/update-posgrados_transacciones_detalles.dto';
import { PosgradosTransaccionesDetalles } from './entities/posgrados_transacciones_detalles.entity';

@ApiTags('posgrados_transacciones_detalles')
@Controller('posgrados_transacciones_detalles')
export class PosgradosTransaccionesDetallesController {
  constructor(private readonly posgradosTransaccionesDetallesService: PosgradosTransaccionesDetallesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new posgrados_transacciones_detalles' })
  @ApiResponse({ status: 201, description: 'The posgrados_transacciones_detalles has been successfully created.', type: PosgradosTransaccionesDetalles })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePosgradosTransaccionesDetallesDto): Promise<PosgradosTransaccionesDetalles> {
    return await this.posgradosTransaccionesDetallesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all posgrados_transacciones_detalles records' })
  @ApiResponse({ status: 200, description: 'List of all posgrados_transacciones_detalles records.', type: [PosgradosTransaccionesDetalles] })
  async findAll(): Promise<PosgradosTransaccionesDetalles[]> {
    return await this.posgradosTransaccionesDetallesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a posgrados_transacciones_detalles by id' })
  @ApiResponse({ status: 200, description: 'The posgrados_transacciones_detalles record.', type: PosgradosTransaccionesDetalles })
  @ApiResponse({ status: 404, description: 'PosgradosTransaccionesDetalles not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PosgradosTransaccionesDetalles> {
    return await this.posgradosTransaccionesDetallesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a posgrados_transacciones_detalles' })
  @ApiResponse({ status: 200, description: 'The posgrados_transacciones_detalles has been successfully updated.', type: PosgradosTransaccionesDetalles })
  @ApiResponse({ status: 404, description: 'PosgradosTransaccionesDetalles not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePosgradosTransaccionesDetallesDto
  ): Promise<PosgradosTransaccionesDetalles> {
    return await this.posgradosTransaccionesDetallesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a posgrados_transacciones_detalles' })
  @ApiResponse({ status: 204, description: 'The posgrados_transacciones_detalles has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PosgradosTransaccionesDetalles not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.posgradosTransaccionesDetallesService.remove(id);
  }
}