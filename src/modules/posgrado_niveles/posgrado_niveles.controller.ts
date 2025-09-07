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
import { PosgradoNivelesService } from './posgrado_niveles.service';
import { CreatePosgradoNivelesDto } from './dto/create-posgrado_niveles.dto';
import { UpdatePosgradoNivelesDto } from './dto/update-posgrado_niveles.dto';
import { PosgradoNiveles } from './entities/posgrado_niveles.entity';

@ApiTags('posgrado_niveles')
@Controller('posgrado_niveles')
export class PosgradoNivelesController {
  constructor(private readonly posgradoNivelesService: PosgradoNivelesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new posgrado_niveles' })
  @ApiResponse({ status: 201, description: 'The posgrado_niveles has been successfully created.', type: PosgradoNiveles })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePosgradoNivelesDto): Promise<PosgradoNiveles> {
    return await this.posgradoNivelesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all posgrado_niveles records' })
  @ApiResponse({ status: 200, description: 'List of all posgrado_niveles records.', type: [PosgradoNiveles] })
  async findAll(): Promise<PosgradoNiveles[]> {
    return await this.posgradoNivelesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a posgrado_niveles by id' })
  @ApiResponse({ status: 200, description: 'The posgrado_niveles record.', type: PosgradoNiveles })
  @ApiResponse({ status: 404, description: 'PosgradoNiveles not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PosgradoNiveles> {
    return await this.posgradoNivelesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a posgrado_niveles' })
  @ApiResponse({ status: 200, description: 'The posgrado_niveles has been successfully updated.', type: PosgradoNiveles })
  @ApiResponse({ status: 404, description: 'PosgradoNiveles not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePosgradoNivelesDto
  ): Promise<PosgradoNiveles> {
    return await this.posgradoNivelesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a posgrado_niveles' })
  @ApiResponse({ status: 204, description: 'The posgrado_niveles has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PosgradoNiveles not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.posgradoNivelesService.remove(id);
  }
}