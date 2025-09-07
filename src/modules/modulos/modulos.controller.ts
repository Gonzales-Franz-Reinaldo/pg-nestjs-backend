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
import { ModulosService } from './modulos.service';
import { CreateModulosDto } from './dto/create-modulos.dto';
import { UpdateModulosDto } from './dto/update-modulos.dto';
import { Modulos } from './entities/modulos.entity';

@ApiTags('modulos')
@Controller('modulos')
export class ModulosController {
  constructor(private readonly modulosService: ModulosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new modulos' })
  @ApiResponse({ status: 201, description: 'The modulos has been successfully created.', type: Modulos })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateModulosDto): Promise<Modulos> {
    return await this.modulosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all modulos records' })
  @ApiResponse({ status: 200, description: 'List of all modulos records.', type: [Modulos] })
  async findAll(): Promise<Modulos[]> {
    return await this.modulosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a modulos by id' })
  @ApiResponse({ status: 200, description: 'The modulos record.', type: Modulos })
  @ApiResponse({ status: 404, description: 'Modulos not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Modulos> {
    return await this.modulosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a modulos' })
  @ApiResponse({ status: 200, description: 'The modulos has been successfully updated.', type: Modulos })
  @ApiResponse({ status: 404, description: 'Modulos not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateModulosDto
  ): Promise<Modulos> {
    return await this.modulosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a modulos' })
  @ApiResponse({ status: 204, description: 'The modulos has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Modulos not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.modulosService.remove(id);
  }
}