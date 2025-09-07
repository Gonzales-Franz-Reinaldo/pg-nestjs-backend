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
import { GruposSanguineosService } from './grupos_sanguineos.service';
import { CreateGruposSanguineosDto } from './dto/create-grupos_sanguineos.dto';
import { UpdateGruposSanguineosDto } from './dto/update-grupos_sanguineos.dto';
import { GruposSanguineos } from './entities/grupos_sanguineos.entity';

@ApiTags('grupos_sanguineos')
@Controller('grupos_sanguineos')
export class GruposSanguineosController {
  constructor(private readonly gruposSanguineosService: GruposSanguineosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new grupos_sanguineos' })
  @ApiResponse({ status: 201, description: 'The grupos_sanguineos has been successfully created.', type: GruposSanguineos })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateGruposSanguineosDto): Promise<GruposSanguineos> {
    return await this.gruposSanguineosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all grupos_sanguineos records' })
  @ApiResponse({ status: 200, description: 'List of all grupos_sanguineos records.', type: [GruposSanguineos] })
  async findAll(): Promise<GruposSanguineos[]> {
    return await this.gruposSanguineosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a grupos_sanguineos by id' })
  @ApiResponse({ status: 200, description: 'The grupos_sanguineos record.', type: GruposSanguineos })
  @ApiResponse({ status: 404, description: 'GruposSanguineos not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<GruposSanguineos> {
    return await this.gruposSanguineosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a grupos_sanguineos' })
  @ApiResponse({ status: 200, description: 'The grupos_sanguineos has been successfully updated.', type: GruposSanguineos })
  @ApiResponse({ status: 404, description: 'GruposSanguineos not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateGruposSanguineosDto
  ): Promise<GruposSanguineos> {
    return await this.gruposSanguineosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a grupos_sanguineos' })
  @ApiResponse({ status: 204, description: 'The grupos_sanguineos has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'GruposSanguineos not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.gruposSanguineosService.remove(id);
  }
}