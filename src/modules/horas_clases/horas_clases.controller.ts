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
import { HorasClasesService } from './horas_clases.service';
import { CreateHorasClasesDto } from './dto/create-horas_clases.dto';
import { UpdateHorasClasesDto } from './dto/update-horas_clases.dto';
import { HorasClases } from './entities/horas_clases.entity';

@ApiTags('horas_clases')
@Controller('horas_clases')
export class HorasClasesController {
  constructor(private readonly horasClasesService: HorasClasesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new horas_clases' })
  @ApiResponse({ status: 201, description: 'The horas_clases has been successfully created.', type: HorasClases })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateHorasClasesDto): Promise<HorasClases> {
    return await this.horasClasesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all horas_clases records' })
  @ApiResponse({ status: 200, description: 'List of all horas_clases records.', type: [HorasClases] })
  async findAll(): Promise<HorasClases[]> {
    return await this.horasClasesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a horas_clases by id' })
  @ApiResponse({ status: 200, description: 'The horas_clases record.', type: HorasClases })
  @ApiResponse({ status: 404, description: 'HorasClases not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<HorasClases> {
    return await this.horasClasesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a horas_clases' })
  @ApiResponse({ status: 200, description: 'The horas_clases has been successfully updated.', type: HorasClases })
  @ApiResponse({ status: 404, description: 'HorasClases not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateHorasClasesDto
  ): Promise<HorasClases> {
    return await this.horasClasesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a horas_clases' })
  @ApiResponse({ status: 204, description: 'The horas_clases has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'HorasClases not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.horasClasesService.remove(id);
  }
}