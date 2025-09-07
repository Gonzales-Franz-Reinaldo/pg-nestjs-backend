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
import { EmisionCedulasService } from './emision_cedulas.service';
import { CreateEmisionCedulasDto } from './dto/create-emision_cedulas.dto';
import { UpdateEmisionCedulasDto } from './dto/update-emision_cedulas.dto';
import { EmisionCedulas } from './entities/emision_cedulas.entity';

@ApiTags('emision_cedulas')
@Controller('emision_cedulas')
export class EmisionCedulasController {
  constructor(private readonly emisionCedulasService: EmisionCedulasService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new emision_cedulas' })
  @ApiResponse({ status: 201, description: 'The emision_cedulas has been successfully created.', type: EmisionCedulas })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateEmisionCedulasDto): Promise<EmisionCedulas> {
    return await this.emisionCedulasService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all emision_cedulas records' })
  @ApiResponse({ status: 200, description: 'List of all emision_cedulas records.', type: [EmisionCedulas] })
  async findAll(): Promise<EmisionCedulas[]> {
    return await this.emisionCedulasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a emision_cedulas by id' })
  @ApiResponse({ status: 200, description: 'The emision_cedulas record.', type: EmisionCedulas })
  @ApiResponse({ status: 404, description: 'EmisionCedulas not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<EmisionCedulas> {
    return await this.emisionCedulasService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a emision_cedulas' })
  @ApiResponse({ status: 200, description: 'The emision_cedulas has been successfully updated.', type: EmisionCedulas })
  @ApiResponse({ status: 404, description: 'EmisionCedulas not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateEmisionCedulasDto
  ): Promise<EmisionCedulas> {
    return await this.emisionCedulasService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a emision_cedulas' })
  @ApiResponse({ status: 204, description: 'The emision_cedulas has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'EmisionCedulas not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.emisionCedulasService.remove(id);
  }
}