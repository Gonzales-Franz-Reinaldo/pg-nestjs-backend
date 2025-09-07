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
import { CampusService } from './campus.service';
import { CreateCampusDto } from './dto/create-campus.dto';
import { UpdateCampusDto } from './dto/update-campus.dto';
import { Campus } from './entities/campus.entity';

@ApiTags('campus')
@Controller('campus')
export class CampusController {
  constructor(private readonly campusService: CampusService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new campus' })
  @ApiResponse({ status: 201, description: 'The campus has been successfully created.', type: Campus })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateCampusDto): Promise<Campus> {
    return await this.campusService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all campus records' })
  @ApiResponse({ status: 200, description: 'List of all campus records.', type: [Campus] })
  async findAll(): Promise<Campus[]> {
    return await this.campusService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a campus by id' })
  @ApiResponse({ status: 200, description: 'The campus record.', type: Campus })
  @ApiResponse({ status: 404, description: 'Campus not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Campus> {
    return await this.campusService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a campus' })
  @ApiResponse({ status: 200, description: 'The campus has been successfully updated.', type: Campus })
  @ApiResponse({ status: 404, description: 'Campus not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateCampusDto
  ): Promise<Campus> {
    return await this.campusService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a campus' })
  @ApiResponse({ status: 204, description: 'The campus has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Campus not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.campusService.remove(id);
  }
}