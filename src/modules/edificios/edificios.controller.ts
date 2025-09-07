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
import { EdificiosService } from './edificios.service';
import { CreateEdificiosDto } from './dto/create-edificios.dto';
import { UpdateEdificiosDto } from './dto/update-edificios.dto';
import { Edificios } from './entities/edificios.entity';

@ApiTags('edificios')
@Controller('edificios')
export class EdificiosController {
  constructor(private readonly edificiosService: EdificiosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new edificios' })
  @ApiResponse({ status: 201, description: 'The edificios has been successfully created.', type: Edificios })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateEdificiosDto): Promise<Edificios> {
    return await this.edificiosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all edificios records' })
  @ApiResponse({ status: 200, description: 'List of all edificios records.', type: [Edificios] })
  async findAll(): Promise<Edificios[]> {
    return await this.edificiosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a edificios by id' })
  @ApiResponse({ status: 200, description: 'The edificios record.', type: Edificios })
  @ApiResponse({ status: 404, description: 'Edificios not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Edificios> {
    return await this.edificiosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a edificios' })
  @ApiResponse({ status: 200, description: 'The edificios has been successfully updated.', type: Edificios })
  @ApiResponse({ status: 404, description: 'Edificios not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateEdificiosDto
  ): Promise<Edificios> {
    return await this.edificiosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a edificios' })
  @ApiResponse({ status: 204, description: 'The edificios has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Edificios not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.edificiosService.remove(id);
  }
}