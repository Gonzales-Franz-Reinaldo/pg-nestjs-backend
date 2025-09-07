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
import { TiposAmbientesService } from './tipos_ambientes.service';
import { CreateTiposAmbientesDto } from './dto/create-tipos_ambientes.dto';
import { UpdateTiposAmbientesDto } from './dto/update-tipos_ambientes.dto';
import { TiposAmbientes } from './entities/tipos_ambientes.entity';

@ApiTags('tipos_ambientes')
@Controller('tipos_ambientes')
export class TiposAmbientesController {
  constructor(private readonly tiposAmbientesService: TiposAmbientesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new tipos_ambientes' })
  @ApiResponse({ status: 201, description: 'The tipos_ambientes has been successfully created.', type: TiposAmbientes })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateTiposAmbientesDto): Promise<TiposAmbientes> {
    return await this.tiposAmbientesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all tipos_ambientes records' })
  @ApiResponse({ status: 200, description: 'List of all tipos_ambientes records.', type: [TiposAmbientes] })
  async findAll(): Promise<TiposAmbientes[]> {
    return await this.tiposAmbientesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a tipos_ambientes by id' })
  @ApiResponse({ status: 200, description: 'The tipos_ambientes record.', type: TiposAmbientes })
  @ApiResponse({ status: 404, description: 'TiposAmbientes not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<TiposAmbientes> {
    return await this.tiposAmbientesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a tipos_ambientes' })
  @ApiResponse({ status: 200, description: 'The tipos_ambientes has been successfully updated.', type: TiposAmbientes })
  @ApiResponse({ status: 404, description: 'TiposAmbientes not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateTiposAmbientesDto
  ): Promise<TiposAmbientes> {
    return await this.tiposAmbientesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a tipos_ambientes' })
  @ApiResponse({ status: 204, description: 'The tipos_ambientes has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'TiposAmbientes not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.tiposAmbientesService.remove(id);
  }
}