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
import { PosgradosTransaccionesService } from './posgrados_transacciones.service';
import { CreatePosgradosTransaccionesDto } from './dto/create-posgrados_transacciones.dto';
import { UpdatePosgradosTransaccionesDto } from './dto/update-posgrados_transacciones.dto';
import { PosgradosTransacciones } from './entities/posgrados_transacciones.entity';

@ApiTags('posgrados_transacciones')
@Controller('posgrados_transacciones')
export class PosgradosTransaccionesController {
  constructor(private readonly posgradosTransaccionesService: PosgradosTransaccionesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new posgrados_transacciones' })
  @ApiResponse({ status: 201, description: 'The posgrados_transacciones has been successfully created.', type: PosgradosTransacciones })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePosgradosTransaccionesDto): Promise<PosgradosTransacciones> {
    return await this.posgradosTransaccionesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all posgrados_transacciones records' })
  @ApiResponse({ status: 200, description: 'List of all posgrados_transacciones records.', type: [PosgradosTransacciones] })
  async findAll(): Promise<PosgradosTransacciones[]> {
    return await this.posgradosTransaccionesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a posgrados_transacciones by id' })
  @ApiResponse({ status: 200, description: 'The posgrados_transacciones record.', type: PosgradosTransacciones })
  @ApiResponse({ status: 404, description: 'PosgradosTransacciones not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PosgradosTransacciones> {
    return await this.posgradosTransaccionesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a posgrados_transacciones' })
  @ApiResponse({ status: 200, description: 'The posgrados_transacciones has been successfully updated.', type: PosgradosTransacciones })
  @ApiResponse({ status: 404, description: 'PosgradosTransacciones not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePosgradosTransaccionesDto
  ): Promise<PosgradosTransacciones> {
    return await this.posgradosTransaccionesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a posgrados_transacciones' })
  @ApiResponse({ status: 204, description: 'The posgrados_transacciones has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PosgradosTransacciones not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.posgradosTransaccionesService.remove(id);
  }
}