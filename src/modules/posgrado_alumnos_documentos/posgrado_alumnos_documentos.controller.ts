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
import { PosgradoAlumnosDocumentosService } from './posgrado_alumnos_documentos.service';
import { CreatePosgradoAlumnosDocumentosDto } from './dto/create-posgrado_alumnos_documentos.dto';
import { UpdatePosgradoAlumnosDocumentosDto } from './dto/update-posgrado_alumnos_documentos.dto';
import { PosgradoAlumnosDocumentos } from './entities/posgrado_alumnos_documentos.entity';

@ApiTags('posgrado_alumnos_documentos')
@Controller('posgrado_alumnos_documentos')
export class PosgradoAlumnosDocumentosController {
  constructor(private readonly posgradoAlumnosDocumentosService: PosgradoAlumnosDocumentosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new posgrado_alumnos_documentos' })
  @ApiResponse({ status: 201, description: 'The posgrado_alumnos_documentos has been successfully created.', type: PosgradoAlumnosDocumentos })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePosgradoAlumnosDocumentosDto): Promise<PosgradoAlumnosDocumentos> {
    return await this.posgradoAlumnosDocumentosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all posgrado_alumnos_documentos records' })
  @ApiResponse({ status: 200, description: 'List of all posgrado_alumnos_documentos records.', type: [PosgradoAlumnosDocumentos] })
  async findAll(): Promise<PosgradoAlumnosDocumentos[]> {
    return await this.posgradoAlumnosDocumentosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a posgrado_alumnos_documentos by id' })
  @ApiResponse({ status: 200, description: 'The posgrado_alumnos_documentos record.', type: PosgradoAlumnosDocumentos })
  @ApiResponse({ status: 404, description: 'PosgradoAlumnosDocumentos not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PosgradoAlumnosDocumentos> {
    return await this.posgradoAlumnosDocumentosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a posgrado_alumnos_documentos' })
  @ApiResponse({ status: 200, description: 'The posgrado_alumnos_documentos has been successfully updated.', type: PosgradoAlumnosDocumentos })
  @ApiResponse({ status: 404, description: 'PosgradoAlumnosDocumentos not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePosgradoAlumnosDocumentosDto
  ): Promise<PosgradoAlumnosDocumentos> {
    return await this.posgradoAlumnosDocumentosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a posgrado_alumnos_documentos' })
  @ApiResponse({ status: 204, description: 'The posgrado_alumnos_documentos has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PosgradoAlumnosDocumentos not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.posgradoAlumnosDocumentosService.remove(id);
  }
}