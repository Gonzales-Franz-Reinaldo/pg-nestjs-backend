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
import { PosgradoMateriasService } from './posgrado_materias.service';
import { CreatePosgradoMateriasDto } from './dto/create-posgrado_materias.dto';
import { UpdatePosgradoMateriasDto } from './dto/update-posgrado_materias.dto';
import { PosgradoMaterias } from './entities/posgrado_materias.entity';

@ApiTags('posgrado_materias')
@Controller('posgrado_materias')
export class PosgradoMateriasController {
  constructor(private readonly posgradoMateriasService: PosgradoMateriasService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new posgrado_materias' })
  @ApiResponse({ status: 201, description: 'The posgrado_materias has been successfully created.', type: PosgradoMaterias })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePosgradoMateriasDto): Promise<PosgradoMaterias> {
    return await this.posgradoMateriasService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all posgrado_materias records' })
  @ApiResponse({ status: 200, description: 'List of all posgrado_materias records.', type: [PosgradoMaterias] })
  async findAll(): Promise<PosgradoMaterias[]> {
    return await this.posgradoMateriasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a posgrado_materias by id' })
  @ApiResponse({ status: 200, description: 'The posgrado_materias record.', type: PosgradoMaterias })
  @ApiResponse({ status: 404, description: 'PosgradoMaterias not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PosgradoMaterias> {
    return await this.posgradoMateriasService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a posgrado_materias' })
  @ApiResponse({ status: 200, description: 'The posgrado_materias has been successfully updated.', type: PosgradoMaterias })
  @ApiResponse({ status: 404, description: 'PosgradoMaterias not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePosgradoMateriasDto
  ): Promise<PosgradoMaterias> {
    return await this.posgradoMateriasService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a posgrado_materias' })
  @ApiResponse({ status: 204, description: 'The posgrado_materias has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PosgradoMaterias not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.posgradoMateriasService.remove(id);
  }
}