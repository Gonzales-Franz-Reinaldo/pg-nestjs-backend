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
import { DiasService } from './dias.service';
import { CreateDiasDto } from './dto/create-dias.dto';
import { UpdateDiasDto } from './dto/update-dias.dto';
import { Dias } from './entities/dias.entity';

@ApiTags('dias')
@Controller('dias')
export class DiasController {
  constructor(private readonly diasService: DiasService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new dias' })
  @ApiResponse({ status: 201, description: 'The dias has been successfully created.', type: Dias })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateDiasDto): Promise<Dias> {
    return await this.diasService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all dias records' })
  @ApiResponse({ status: 200, description: 'List of all dias records.', type: [Dias] })
  async findAll(): Promise<Dias[]> {
    return await this.diasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a dias by id' })
  @ApiResponse({ status: 200, description: 'The dias record.', type: Dias })
  @ApiResponse({ status: 404, description: 'Dias not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Dias> {
    return await this.diasService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a dias' })
  @ApiResponse({ status: 200, description: 'The dias has been successfully updated.', type: Dias })
  @ApiResponse({ status: 404, description: 'Dias not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateDiasDto
  ): Promise<Dias> {
    return await this.diasService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a dias' })
  @ApiResponse({ status: 204, description: 'The dias has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Dias not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.diasService.remove(id);
  }
}