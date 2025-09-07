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
import { EstadosCivilesService } from './estados_civiles.service';
import { CreateEstadosCivilesDto } from './dto/create-estados_civiles.dto';
import { UpdateEstadosCivilesDto } from './dto/update-estados_civiles.dto';
import { EstadosCiviles } from './entities/estados_civiles.entity';

@ApiTags('estados_civiles')
@Controller('estados_civiles')
export class EstadosCivilesController {
  constructor(private readonly estadosCivilesService: EstadosCivilesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new estados_civiles' })
  @ApiResponse({ status: 201, description: 'The estados_civiles has been successfully created.', type: EstadosCiviles })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateEstadosCivilesDto): Promise<EstadosCiviles> {
    return await this.estadosCivilesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all estados_civiles records' })
  @ApiResponse({ status: 200, description: 'List of all estados_civiles records.', type: [EstadosCiviles] })
  async findAll(): Promise<EstadosCiviles[]> {
    return await this.estadosCivilesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a estados_civiles by id' })
  @ApiResponse({ status: 200, description: 'The estados_civiles record.', type: EstadosCiviles })
  @ApiResponse({ status: 404, description: 'EstadosCiviles not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<EstadosCiviles> {
    return await this.estadosCivilesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a estados_civiles' })
  @ApiResponse({ status: 200, description: 'The estados_civiles has been successfully updated.', type: EstadosCiviles })
  @ApiResponse({ status: 404, description: 'EstadosCiviles not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateEstadosCivilesDto
  ): Promise<EstadosCiviles> {
    return await this.estadosCivilesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a estados_civiles' })
  @ApiResponse({ status: 204, description: 'The estados_civiles has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'EstadosCiviles not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.estadosCivilesService.remove(id);
  }
}