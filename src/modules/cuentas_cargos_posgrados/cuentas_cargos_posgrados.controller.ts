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
import { CuentasCargosPosgradosService } from './cuentas_cargos_posgrados.service';
import { CreateCuentasCargosPosgradosDto } from './dto/create-cuentas_cargos_posgrados.dto';
import { UpdateCuentasCargosPosgradosDto } from './dto/update-cuentas_cargos_posgrados.dto';
import { CuentasCargosPosgrados } from './entities/cuentas_cargos_posgrados.entity';

@ApiTags('cuentas_cargos_posgrados')
@Controller('cuentas_cargos_posgrados')
export class CuentasCargosPosgradosController {
  constructor(private readonly cuentasCargosPosgradosService: CuentasCargosPosgradosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new cuentas_cargos_posgrados' })
  @ApiResponse({ status: 201, description: 'The cuentas_cargos_posgrados has been successfully created.', type: CuentasCargosPosgrados })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateCuentasCargosPosgradosDto): Promise<CuentasCargosPosgrados> {
    return await this.cuentasCargosPosgradosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all cuentas_cargos_posgrados records' })
  @ApiResponse({ status: 200, description: 'List of all cuentas_cargos_posgrados records.', type: [CuentasCargosPosgrados] })
  async findAll(): Promise<CuentasCargosPosgrados[]> {
    return await this.cuentasCargosPosgradosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a cuentas_cargos_posgrados by id' })
  @ApiResponse({ status: 200, description: 'The cuentas_cargos_posgrados record.', type: CuentasCargosPosgrados })
  @ApiResponse({ status: 404, description: 'CuentasCargosPosgrados not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<CuentasCargosPosgrados> {
    return await this.cuentasCargosPosgradosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a cuentas_cargos_posgrados' })
  @ApiResponse({ status: 200, description: 'The cuentas_cargos_posgrados has been successfully updated.', type: CuentasCargosPosgrados })
  @ApiResponse({ status: 404, description: 'CuentasCargosPosgrados not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateCuentasCargosPosgradosDto
  ): Promise<CuentasCargosPosgrados> {
    return await this.cuentasCargosPosgradosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a cuentas_cargos_posgrados' })
  @ApiResponse({ status: 204, description: 'The cuentas_cargos_posgrados has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'CuentasCargosPosgrados not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.cuentasCargosPosgradosService.remove(id);
  }
}