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
import { NivelesAcademicosTramitesDocumentosService } from './niveles_academicos_tramites_documentos.service';
import { CreateNivelesAcademicosTramitesDocumentosDto } from './dto/create-niveles_academicos_tramites_documentos.dto';
import { UpdateNivelesAcademicosTramitesDocumentosDto } from './dto/update-niveles_academicos_tramites_documentos.dto';
import { NivelesAcademicosTramitesDocumentos } from './entities/niveles_academicos_tramites_documentos.entity';

@ApiTags('niveles_academicos_tramites_documentos')
@Controller('niveles_academicos_tramites_documentos')
export class NivelesAcademicosTramitesDocumentosController {
  constructor(private readonly nivelesAcademicosTramitesDocumentosService: NivelesAcademicosTramitesDocumentosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new niveles_academicos_tramites_documentos' })
  @ApiResponse({ status: 201, description: 'The niveles_academicos_tramites_documentos has been successfully created.', type: NivelesAcademicosTramitesDocumentos })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateNivelesAcademicosTramitesDocumentosDto): Promise<NivelesAcademicosTramitesDocumentos> {
    return await this.nivelesAcademicosTramitesDocumentosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all niveles_academicos_tramites_documentos records' })
  @ApiResponse({ status: 200, description: 'List of all niveles_academicos_tramites_documentos records.', type: [NivelesAcademicosTramitesDocumentos] })
  async findAll(): Promise<NivelesAcademicosTramitesDocumentos[]> {
    return await this.nivelesAcademicosTramitesDocumentosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a niveles_academicos_tramites_documentos by id' })
  @ApiResponse({ status: 200, description: 'The niveles_academicos_tramites_documentos record.', type: NivelesAcademicosTramitesDocumentos })
  @ApiResponse({ status: 404, description: 'NivelesAcademicosTramitesDocumentos not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<NivelesAcademicosTramitesDocumentos> {
    return await this.nivelesAcademicosTramitesDocumentosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a niveles_academicos_tramites_documentos' })
  @ApiResponse({ status: 200, description: 'The niveles_academicos_tramites_documentos has been successfully updated.', type: NivelesAcademicosTramitesDocumentos })
  @ApiResponse({ status: 404, description: 'NivelesAcademicosTramitesDocumentos not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateNivelesAcademicosTramitesDocumentosDto
  ): Promise<NivelesAcademicosTramitesDocumentos> {
    return await this.nivelesAcademicosTramitesDocumentosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a niveles_academicos_tramites_documentos' })
  @ApiResponse({ status: 204, description: 'The niveles_academicos_tramites_documentos has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'NivelesAcademicosTramitesDocumentos not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.nivelesAcademicosTramitesDocumentosService.remove(id);
  }
}