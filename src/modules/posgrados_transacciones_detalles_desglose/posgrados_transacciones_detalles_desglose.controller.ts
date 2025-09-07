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
import { PosgradosTransaccionesDetallesDesgloseService } from './posgrados_transacciones_detalles_desglose.service';
import { CreatePosgradosTransaccionesDetallesDesgloseDto } from './dto/create-posgrados_transacciones_detalles_desglose.dto';
import { UpdatePosgradosTransaccionesDetallesDesgloseDto } from './dto/update-posgrados_transacciones_detalles_desglose.dto';
import { PosgradosTransaccionesDetallesDesglose } from './entities/posgrados_transacciones_detalles_desglose.entity';

@ApiTags('posgrados_transacciones_detalles_desglose')
@Controller('posgrados_transacciones_detalles_desglose')
export class PosgradosTransaccionesDetallesDesgloseController {
  constructor(private readonly posgradosTransaccionesDetallesDesgloseService: PosgradosTransaccionesDetallesDesgloseService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new posgrados_transacciones_detalles_desglose' })
  @ApiResponse({ status: 201, description: 'The posgrados_transacciones_detalles_desglose has been successfully created.', type: PosgradosTransaccionesDetallesDesglose })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePosgradosTransaccionesDetallesDesgloseDto): Promise<PosgradosTransaccionesDetallesDesglose> {
    return await this.posgradosTransaccionesDetallesDesgloseService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all posgrados_transacciones_detalles_desglose records' })
  @ApiResponse({ status: 200, description: 'List of all posgrados_transacciones_detalles_desglose records.', type: [PosgradosTransaccionesDetallesDesglose] })
  async findAll(): Promise<PosgradosTransaccionesDetallesDesglose[]> {
    return await this.posgradosTransaccionesDetallesDesgloseService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a posgrados_transacciones_detalles_desglose by id' })
  @ApiResponse({ status: 200, description: 'The posgrados_transacciones_detalles_desglose record.', type: PosgradosTransaccionesDetallesDesglose })
  @ApiResponse({ status: 404, description: 'PosgradosTransaccionesDetallesDesglose not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PosgradosTransaccionesDetallesDesglose> {
    return await this.posgradosTransaccionesDetallesDesgloseService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a posgrados_transacciones_detalles_desglose' })
  @ApiResponse({ status: 200, description: 'The posgrados_transacciones_detalles_desglose has been successfully updated.', type: PosgradosTransaccionesDetallesDesglose })
  @ApiResponse({ status: 404, description: 'PosgradosTransaccionesDetallesDesglose not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePosgradosTransaccionesDetallesDesgloseDto
  ): Promise<PosgradosTransaccionesDetallesDesglose> {
    return await this.posgradosTransaccionesDetallesDesgloseService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a posgrados_transacciones_detalles_desglose' })
  @ApiResponse({ status: 204, description: 'The posgrados_transacciones_detalles_desglose has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PosgradosTransaccionesDetallesDesglose not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.posgradosTransaccionesDetallesDesgloseService.remove(id);
  }
}