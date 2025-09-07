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
import { SedesService } from './sedes.service';
import { CreateSedesDto } from './dto/create-sedes.dto';
import { UpdateSedesDto } from './dto/update-sedes.dto';
import { Sedes } from './entities/sedes.entity';

@ApiTags('sedes')
@Controller('sedes')
export class SedesController {
  constructor(private readonly sedesService: SedesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new sedes' })
  @ApiResponse({ status: 201, description: 'The sedes has been successfully created.', type: Sedes })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateSedesDto): Promise<Sedes> {
    return await this.sedesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all sedes records' })
  @ApiResponse({ status: 200, description: 'List of all sedes records.', type: [Sedes] })
  async findAll(): Promise<Sedes[]> {
    return await this.sedesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a sedes by id' })
  @ApiResponse({ status: 200, description: 'The sedes record.', type: Sedes })
  @ApiResponse({ status: 404, description: 'Sedes not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Sedes> {
    return await this.sedesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a sedes' })
  @ApiResponse({ status: 200, description: 'The sedes has been successfully updated.', type: Sedes })
  @ApiResponse({ status: 404, description: 'Sedes not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateSedesDto
  ): Promise<Sedes> {
    return await this.sedesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a sedes' })
  @ApiResponse({ status: 204, description: 'The sedes has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Sedes not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.sedesService.remove(id);
  }
}