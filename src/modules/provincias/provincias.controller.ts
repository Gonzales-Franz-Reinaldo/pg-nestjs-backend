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
import { ProvinciasService } from './provincias.service';
import { CreateProvinciasDto } from './dto/create-provincias.dto';
import { UpdateProvinciasDto } from './dto/update-provincias.dto';
import { Provincias } from './entities/provincias.entity';

@ApiTags('provincias')
@Controller('provincias')
export class ProvinciasController {
  constructor(private readonly provinciasService: ProvinciasService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new provincias' })
  @ApiResponse({ status: 201, description: 'The provincias has been successfully created.', type: Provincias })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateProvinciasDto): Promise<Provincias> {
    return await this.provinciasService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all provincias records' })
  @ApiResponse({ status: 200, description: 'List of all provincias records.', type: [Provincias] })
  async findAll(): Promise<Provincias[]> {
    return await this.provinciasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a provincias by id' })
  @ApiResponse({ status: 200, description: 'The provincias record.', type: Provincias })
  @ApiResponse({ status: 404, description: 'Provincias not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Provincias> {
    return await this.provinciasService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a provincias' })
  @ApiResponse({ status: 200, description: 'The provincias has been successfully updated.', type: Provincias })
  @ApiResponse({ status: 404, description: 'Provincias not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateProvinciasDto
  ): Promise<Provincias> {
    return await this.provinciasService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a provincias' })
  @ApiResponse({ status: 204, description: 'The provincias has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Provincias not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.provinciasService.remove(id);
  }
}