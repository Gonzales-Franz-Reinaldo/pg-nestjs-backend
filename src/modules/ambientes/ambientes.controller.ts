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
import { AmbientesService } from './ambientes.service';
import { CreateAmbientesDto } from './dto/create-ambientes.dto';
import { UpdateAmbientesDto } from './dto/update-ambientes.dto';
import { Ambientes } from './entities/ambientes.entity';

@ApiTags('ambientes')
@Controller('ambientes')
export class AmbientesController {
  constructor(private readonly ambientesService: AmbientesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new ambientes' })
  @ApiResponse({ status: 201, description: 'The ambientes has been successfully created.', type: Ambientes })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateAmbientesDto): Promise<Ambientes> {
    return await this.ambientesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all ambientes records' })
  @ApiResponse({ status: 200, description: 'List of all ambientes records.', type: [Ambientes] })
  async findAll(): Promise<Ambientes[]> {
    return await this.ambientesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a ambientes by id' })
  @ApiResponse({ status: 200, description: 'The ambientes record.', type: Ambientes })
  @ApiResponse({ status: 404, description: 'Ambientes not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Ambientes> {
    return await this.ambientesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a ambientes' })
  @ApiResponse({ status: 200, description: 'The ambientes has been successfully updated.', type: Ambientes })
  @ApiResponse({ status: 404, description: 'Ambientes not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateAmbientesDto
  ): Promise<Ambientes> {
    return await this.ambientesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a ambientes' })
  @ApiResponse({ status: 204, description: 'The ambientes has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Ambientes not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.ambientesService.remove(id);
  }
}