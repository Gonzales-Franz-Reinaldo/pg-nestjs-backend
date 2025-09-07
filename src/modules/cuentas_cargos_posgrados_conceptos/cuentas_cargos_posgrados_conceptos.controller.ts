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
import { CuentasCargosPosgradosConceptosService } from './cuentas_cargos_posgrados_conceptos.service';
import { CreateCuentasCargosPosgradosConceptosDto } from './dto/create-cuentas_cargos_posgrados_conceptos.dto';
import { UpdateCuentasCargosPosgradosConceptosDto } from './dto/update-cuentas_cargos_posgrados_conceptos.dto';
import { CuentasCargosPosgradosConceptos } from './entities/cuentas_cargos_posgrados_conceptos.entity';

@ApiTags('cuentas_cargos_posgrados_conceptos')
@Controller('cuentas_cargos_posgrados_conceptos')
export class CuentasCargosPosgradosConceptosController {
  constructor(private readonly cuentasCargosPosgradosConceptosService: CuentasCargosPosgradosConceptosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new cuentas_cargos_posgrados_conceptos' })
  @ApiResponse({ status: 201, description: 'The cuentas_cargos_posgrados_conceptos has been successfully created.', type: CuentasCargosPosgradosConceptos })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateCuentasCargosPosgradosConceptosDto): Promise<CuentasCargosPosgradosConceptos> {
    return await this.cuentasCargosPosgradosConceptosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all cuentas_cargos_posgrados_conceptos records' })
  @ApiResponse({ status: 200, description: 'List of all cuentas_cargos_posgrados_conceptos records.', type: [CuentasCargosPosgradosConceptos] })
  async findAll(): Promise<CuentasCargosPosgradosConceptos[]> {
    return await this.cuentasCargosPosgradosConceptosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a cuentas_cargos_posgrados_conceptos by id' })
  @ApiResponse({ status: 200, description: 'The cuentas_cargos_posgrados_conceptos record.', type: CuentasCargosPosgradosConceptos })
  @ApiResponse({ status: 404, description: 'CuentasCargosPosgradosConceptos not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<CuentasCargosPosgradosConceptos> {
    return await this.cuentasCargosPosgradosConceptosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a cuentas_cargos_posgrados_conceptos' })
  @ApiResponse({ status: 200, description: 'The cuentas_cargos_posgrados_conceptos has been successfully updated.', type: CuentasCargosPosgradosConceptos })
  @ApiResponse({ status: 404, description: 'CuentasCargosPosgradosConceptos not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateCuentasCargosPosgradosConceptosDto
  ): Promise<CuentasCargosPosgradosConceptos> {
    return await this.cuentasCargosPosgradosConceptosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a cuentas_cargos_posgrados_conceptos' })
  @ApiResponse({ status: 204, description: 'The cuentas_cargos_posgrados_conceptos has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'CuentasCargosPosgradosConceptos not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.cuentasCargosPosgradosConceptosService.remove(id);
  }
}