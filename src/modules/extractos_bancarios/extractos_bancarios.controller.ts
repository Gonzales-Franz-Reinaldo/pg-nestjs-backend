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
import { ExtractosBancariosService } from './extractos_bancarios.service';
import { CreateExtractosBancariosDto } from './dto/create-extractos_bancarios.dto';
import { UpdateExtractosBancariosDto } from './dto/update-extractos_bancarios.dto';
import { ExtractosBancarios } from './entities/extractos_bancarios.entity';

@ApiTags('extractos_bancarios')
@Controller('extractos_bancarios')
export class ExtractosBancariosController {
  constructor(private readonly extractosBancariosService: ExtractosBancariosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new extractos_bancarios' })
  @ApiResponse({ status: 201, description: 'The extractos_bancarios has been successfully created.', type: ExtractosBancarios })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateExtractosBancariosDto): Promise<ExtractosBancarios> {
    return await this.extractosBancariosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all extractos_bancarios records' })
  @ApiResponse({ status: 200, description: 'List of all extractos_bancarios records.', type: [ExtractosBancarios] })
  async findAll(): Promise<ExtractosBancarios[]> {
    return await this.extractosBancariosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a extractos_bancarios by id' })
  @ApiResponse({ status: 200, description: 'The extractos_bancarios record.', type: ExtractosBancarios })
  @ApiResponse({ status: 404, description: 'ExtractosBancarios not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<ExtractosBancarios> {
    return await this.extractosBancariosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a extractos_bancarios' })
  @ApiResponse({ status: 200, description: 'The extractos_bancarios has been successfully updated.', type: ExtractosBancarios })
  @ApiResponse({ status: 404, description: 'ExtractosBancarios not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateExtractosBancariosDto
  ): Promise<ExtractosBancarios> {
    return await this.extractosBancariosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a extractos_bancarios' })
  @ApiResponse({ status: 204, description: 'The extractos_bancarios has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'ExtractosBancarios not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.extractosBancariosService.remove(id);
  }
}