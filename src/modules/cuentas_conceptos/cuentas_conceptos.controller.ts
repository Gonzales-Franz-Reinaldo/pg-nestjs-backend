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
import { CuentasConceptosService } from './cuentas_conceptos.service';
import { CreateCuentasConceptosDto } from './dto/create-cuentas_conceptos.dto';
import { UpdateCuentasConceptosDto } from './dto/update-cuentas_conceptos.dto';
import { CuentasConceptos } from './entities/cuentas_conceptos.entity';

@ApiTags('cuentas_conceptos')
@Controller('cuentas_conceptos')
export class CuentasConceptosController {
  constructor(private readonly cuentasConceptosService: CuentasConceptosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new cuentas_conceptos' })
  @ApiResponse({ status: 201, description: 'The cuentas_conceptos has been successfully created.', type: CuentasConceptos })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateCuentasConceptosDto): Promise<CuentasConceptos> {
    return await this.cuentasConceptosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all cuentas_conceptos records' })
  @ApiResponse({ status: 200, description: 'List of all cuentas_conceptos records.', type: [CuentasConceptos] })
  async findAll(): Promise<CuentasConceptos[]> {
    return await this.cuentasConceptosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a cuentas_conceptos by id' })
  @ApiResponse({ status: 200, description: 'The cuentas_conceptos record.', type: CuentasConceptos })
  @ApiResponse({ status: 404, description: 'CuentasConceptos not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<CuentasConceptos> {
    return await this.cuentasConceptosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a cuentas_conceptos' })
  @ApiResponse({ status: 200, description: 'The cuentas_conceptos has been successfully updated.', type: CuentasConceptos })
  @ApiResponse({ status: 404, description: 'CuentasConceptos not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateCuentasConceptosDto
  ): Promise<CuentasConceptos> {
    return await this.cuentasConceptosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a cuentas_conceptos' })
  @ApiResponse({ status: 204, description: 'The cuentas_conceptos has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'CuentasConceptos not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.cuentasConceptosService.remove(id);
  }
}