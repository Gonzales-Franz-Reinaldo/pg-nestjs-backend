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
import { TramitesDocumentosService } from './tramites_documentos.service';
import { CreateTramitesDocumentosDto } from './dto/create-tramites_documentos.dto';
import { UpdateTramitesDocumentosDto } from './dto/update-tramites_documentos.dto';
import { TramitesDocumentos } from './entities/tramites_documentos.entity';

@ApiTags('tramites_documentos')
@Controller('tramites_documentos')
export class TramitesDocumentosController {
  constructor(private readonly tramitesDocumentosService: TramitesDocumentosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new tramites_documentos' })
  @ApiResponse({ status: 201, description: 'The tramites_documentos has been successfully created.', type: TramitesDocumentos })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateTramitesDocumentosDto): Promise<TramitesDocumentos> {
    return await this.tramitesDocumentosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all tramites_documentos records' })
  @ApiResponse({ status: 200, description: 'List of all tramites_documentos records.', type: [TramitesDocumentos] })
  async findAll(): Promise<TramitesDocumentos[]> {
    return await this.tramitesDocumentosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a tramites_documentos by id' })
  @ApiResponse({ status: 200, description: 'The tramites_documentos record.', type: TramitesDocumentos })
  @ApiResponse({ status: 404, description: 'TramitesDocumentos not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<TramitesDocumentos> {
    return await this.tramitesDocumentosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a tramites_documentos' })
  @ApiResponse({ status: 200, description: 'The tramites_documentos has been successfully updated.', type: TramitesDocumentos })
  @ApiResponse({ status: 404, description: 'TramitesDocumentos not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateTramitesDocumentosDto
  ): Promise<TramitesDocumentos> {
    return await this.tramitesDocumentosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a tramites_documentos' })
  @ApiResponse({ status: 204, description: 'The tramites_documentos has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'TramitesDocumentos not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.tramitesDocumentosService.remove(id);
  }
}