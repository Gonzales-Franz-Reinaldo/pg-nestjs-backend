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
import { PosgradoClasesVideosService } from './posgrado_clases_videos.service';
import { CreatePosgradoClasesVideosDto } from './dto/create-posgrado_clases_videos.dto';
import { UpdatePosgradoClasesVideosDto } from './dto/update-posgrado_clases_videos.dto';
import { PosgradoClasesVideos } from './entities/posgrado_clases_videos.entity';

@ApiTags('posgrado_clases_videos')
@Controller('posgrado_clases_videos')
export class PosgradoClasesVideosController {
  constructor(private readonly posgradoClasesVideosService: PosgradoClasesVideosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new posgrado_clases_videos' })
  @ApiResponse({ status: 201, description: 'The posgrado_clases_videos has been successfully created.', type: PosgradoClasesVideos })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePosgradoClasesVideosDto): Promise<PosgradoClasesVideos> {
    return await this.posgradoClasesVideosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all posgrado_clases_videos records' })
  @ApiResponse({ status: 200, description: 'List of all posgrado_clases_videos records.', type: [PosgradoClasesVideos] })
  async findAll(): Promise<PosgradoClasesVideos[]> {
    return await this.posgradoClasesVideosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a posgrado_clases_videos by id' })
  @ApiResponse({ status: 200, description: 'The posgrado_clases_videos record.', type: PosgradoClasesVideos })
  @ApiResponse({ status: 404, description: 'PosgradoClasesVideos not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PosgradoClasesVideos> {
    return await this.posgradoClasesVideosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a posgrado_clases_videos' })
  @ApiResponse({ status: 200, description: 'The posgrado_clases_videos has been successfully updated.', type: PosgradoClasesVideos })
  @ApiResponse({ status: 404, description: 'PosgradoClasesVideos not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePosgradoClasesVideosDto
  ): Promise<PosgradoClasesVideos> {
    return await this.posgradoClasesVideosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a posgrado_clases_videos' })
  @ApiResponse({ status: 204, description: 'The posgrado_clases_videos has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PosgradoClasesVideos not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.posgradoClasesVideosService.remove(id);
  }
}