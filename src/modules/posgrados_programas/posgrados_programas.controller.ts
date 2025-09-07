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
import { PosgradosProgramasService } from './posgrados_programas.service';
import { CreatePosgradosProgramasDto } from './dto/create-posgrados_programas.dto';
import { UpdatePosgradosProgramasDto } from './dto/update-posgrados_programas.dto';
import { PosgradosProgramas } from './entities/posgrados_programas.entity';

@ApiTags('posgrados_programas')
@Controller('posgrados_programas')
export class PosgradosProgramasController {
  constructor(private readonly posgradosProgramasService: PosgradosProgramasService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new posgrados_programas' })
  @ApiResponse({ status: 201, description: 'The posgrados_programas has been successfully created.', type: PosgradosProgramas })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePosgradosProgramasDto): Promise<PosgradosProgramas> {
    return await this.posgradosProgramasService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all posgrados_programas records' })
  @ApiResponse({ status: 200, description: 'List of all posgrados_programas records.', type: [PosgradosProgramas] })
  async findAll(): Promise<PosgradosProgramas[]> {
    return await this.posgradosProgramasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a posgrados_programas by id' })
  @ApiResponse({ status: 200, description: 'The posgrados_programas record.', type: PosgradosProgramas })
  @ApiResponse({ status: 404, description: 'PosgradosProgramas not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PosgradosProgramas> {
    return await this.posgradosProgramasService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a posgrados_programas' })
  @ApiResponse({ status: 200, description: 'The posgrados_programas has been successfully updated.', type: PosgradosProgramas })
  @ApiResponse({ status: 404, description: 'PosgradosProgramas not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePosgradosProgramasDto
  ): Promise<PosgradosProgramas> {
    return await this.posgradosProgramasService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a posgrados_programas' })
  @ApiResponse({ status: 204, description: 'The posgrados_programas has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PosgradosProgramas not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.posgradosProgramasService.remove(id);
  }
}