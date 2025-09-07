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
import { PaisesService } from './paises.service';
import { CreatePaisesDto } from './dto/create-paises.dto';
import { UpdatePaisesDto } from './dto/update-paises.dto';
import { Paises } from './entities/paises.entity';

@ApiTags('paises')
@Controller('paises')
export class PaisesController {
  constructor(private readonly paisesService: PaisesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new paises' })
  @ApiResponse({ status: 201, description: 'The paises has been successfully created.', type: Paises })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePaisesDto): Promise<Paises> {
    return await this.paisesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all paises records' })
  @ApiResponse({ status: 200, description: 'List of all paises records.', type: [Paises] })
  async findAll(): Promise<Paises[]> {
    return await this.paisesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a paises by id' })
  @ApiResponse({ status: 200, description: 'The paises record.', type: Paises })
  @ApiResponse({ status: 404, description: 'Paises not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Paises> {
    return await this.paisesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a paises' })
  @ApiResponse({ status: 200, description: 'The paises has been successfully updated.', type: Paises })
  @ApiResponse({ status: 404, description: 'Paises not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePaisesDto
  ): Promise<Paises> {
    return await this.paisesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a paises' })
  @ApiResponse({ status: 204, description: 'The paises has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Paises not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.paisesService.remove(id);
  }
}