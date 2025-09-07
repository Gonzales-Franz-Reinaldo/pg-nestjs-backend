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
import { RolesService } from './roles.service';
import { CreateRolesDto } from './dto/create-roles.dto';
import { UpdateRolesDto } from './dto/update-roles.dto';
import { Roles } from './entities/roles.entity';

@ApiTags('roles')
@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new roles' })
  @ApiResponse({ status: 201, description: 'The roles has been successfully created.', type: Roles })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateRolesDto): Promise<Roles> {
    return await this.rolesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all roles records' })
  @ApiResponse({ status: 200, description: 'List of all roles records.', type: [Roles] })
  async findAll(): Promise<Roles[]> {
    return await this.rolesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a roles by id' })
  @ApiResponse({ status: 200, description: 'The roles record.', type: Roles })
  @ApiResponse({ status: 404, description: 'Roles not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Roles> {
    return await this.rolesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a roles' })
  @ApiResponse({ status: 200, description: 'The roles has been successfully updated.', type: Roles })
  @ApiResponse({ status: 404, description: 'Roles not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateRolesDto
  ): Promise<Roles> {
    return await this.rolesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a roles' })
  @ApiResponse({ status: 204, description: 'The roles has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Roles not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.rolesService.remove(id);
  }
}