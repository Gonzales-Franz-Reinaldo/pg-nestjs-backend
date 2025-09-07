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
import { AreasService } from './areas.service';
import { CreateAreasDto } from './dto/create-areas.dto';
import { UpdateAreasDto } from './dto/update-areas.dto';
import { Areas } from './entities/areas.entity';

@ApiTags('areas')
@Controller('areas')
export class AreasController {
  constructor(private readonly areasService: AreasService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new areas' })
  @ApiResponse({ status: 201, description: 'The areas has been successfully created.', type: Areas })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateAreasDto): Promise<Areas> {
    return await this.areasService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all areas records' })
  @ApiResponse({ status: 200, description: 'List of all areas records.', type: [Areas] })
  async findAll(): Promise<Areas[]> {
    return await this.areasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a areas by id' })
  @ApiResponse({ status: 200, description: 'The areas record.', type: Areas })
  @ApiResponse({ status: 404, description: 'Areas not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Areas> {
    return await this.areasService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a areas' })
  @ApiResponse({ status: 200, description: 'The areas has been successfully updated.', type: Areas })
  @ApiResponse({ status: 404, description: 'Areas not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateAreasDto
  ): Promise<Areas> {
    return await this.areasService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a areas' })
  @ApiResponse({ status: 204, description: 'The areas has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Areas not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.areasService.remove(id);
  }
}