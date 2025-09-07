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
import { RolesMenusPrincipalesService } from './roles_menus_principales.service';
import { CreateRolesMenusPrincipalesDto } from './dto/create-roles_menus_principales.dto';
import { UpdateRolesMenusPrincipalesDto } from './dto/update-roles_menus_principales.dto';
import { RolesMenusPrincipales } from './entities/roles_menus_principales.entity';

@ApiTags('roles_menus_principales')
@Controller('roles_menus_principales')
export class RolesMenusPrincipalesController {
  constructor(private readonly rolesMenusPrincipalesService: RolesMenusPrincipalesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new roles_menus_principales' })
  @ApiResponse({ status: 201, description: 'The roles_menus_principales has been successfully created.', type: RolesMenusPrincipales })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateRolesMenusPrincipalesDto): Promise<RolesMenusPrincipales> {
    return await this.rolesMenusPrincipalesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all roles_menus_principales records' })
  @ApiResponse({ status: 200, description: 'List of all roles_menus_principales records.', type: [RolesMenusPrincipales] })
  async findAll(): Promise<RolesMenusPrincipales[]> {
    return await this.rolesMenusPrincipalesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a roles_menus_principales by id' })
  @ApiResponse({ status: 200, description: 'The roles_menus_principales record.', type: RolesMenusPrincipales })
  @ApiResponse({ status: 404, description: 'RolesMenusPrincipales not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<RolesMenusPrincipales> {
    return await this.rolesMenusPrincipalesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a roles_menus_principales' })
  @ApiResponse({ status: 200, description: 'The roles_menus_principales has been successfully updated.', type: RolesMenusPrincipales })
  @ApiResponse({ status: 404, description: 'RolesMenusPrincipales not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateRolesMenusPrincipalesDto
  ): Promise<RolesMenusPrincipales> {
    return await this.rolesMenusPrincipalesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a roles_menus_principales' })
  @ApiResponse({ status: 204, description: 'The roles_menus_principales has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'RolesMenusPrincipales not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.rolesMenusPrincipalesService.remove(id);
  }
}