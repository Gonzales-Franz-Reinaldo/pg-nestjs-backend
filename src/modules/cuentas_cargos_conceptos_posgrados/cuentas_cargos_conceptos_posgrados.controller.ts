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
import { CuentasCargosConceptosPosgradosService } from './cuentas_cargos_conceptos_posgrados.service';
import { CreateCuentasCargosConceptosPosgradosDto } from './dto/create-cuentas_cargos_conceptos_posgrados.dto';
import { UpdateCuentasCargosConceptosPosgradosDto } from './dto/update-cuentas_cargos_conceptos_posgrados.dto';
import { CuentasCargosConceptosPosgrados } from './entities/cuentas_cargos_conceptos_posgrados.entity';

@ApiTags('cuentas_cargos_conceptos_posgrados')
@Controller('cuentas_cargos_conceptos_posgrados')
export class CuentasCargosConceptosPosgradosController {
  constructor(private readonly cuentasCargosConceptosPosgradosService: CuentasCargosConceptosPosgradosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new cuentas_cargos_conceptos_posgrados' })
  @ApiResponse({ status: 201, description: 'The cuentas_cargos_conceptos_posgrados has been successfully created.', type: CuentasCargosConceptosPosgrados })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateCuentasCargosConceptosPosgradosDto): Promise<CuentasCargosConceptosPosgrados> {
    return await this.cuentasCargosConceptosPosgradosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all cuentas_cargos_conceptos_posgrados records' })
  @ApiResponse({ status: 200, description: 'List of all cuentas_cargos_conceptos_posgrados records.', type: [CuentasCargosConceptosPosgrados] })
  async findAll(): Promise<CuentasCargosConceptosPosgrados[]> {
    return await this.cuentasCargosConceptosPosgradosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a cuentas_cargos_conceptos_posgrados by id' })
  @ApiResponse({ status: 200, description: 'The cuentas_cargos_conceptos_posgrados record.', type: CuentasCargosConceptosPosgrados })
  @ApiResponse({ status: 404, description: 'CuentasCargosConceptosPosgrados not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<CuentasCargosConceptosPosgrados> {
    return await this.cuentasCargosConceptosPosgradosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a cuentas_cargos_conceptos_posgrados' })
  @ApiResponse({ status: 200, description: 'The cuentas_cargos_conceptos_posgrados has been successfully updated.', type: CuentasCargosConceptosPosgrados })
  @ApiResponse({ status: 404, description: 'CuentasCargosConceptosPosgrados not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateCuentasCargosConceptosPosgradosDto
  ): Promise<CuentasCargosConceptosPosgrados> {
    return await this.cuentasCargosConceptosPosgradosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a cuentas_cargos_conceptos_posgrados' })
  @ApiResponse({ status: 204, description: 'The cuentas_cargos_conceptos_posgrados has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'CuentasCargosConceptosPosgrados not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.cuentasCargosConceptosPosgradosService.remove(id);
  }
}