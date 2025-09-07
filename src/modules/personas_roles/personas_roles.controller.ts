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
import { PersonasRolesService } from './personas_roles.service';
import { CreatePersonasRolesDto } from './dto/create-personas_roles.dto';
import { UpdatePersonasRolesDto } from './dto/update-personas_roles.dto';
import { PersonasRoles } from './entities/personas_roles.entity';

@ApiTags('personas_roles')
@Controller('personas_roles')
export class PersonasRolesController {
  constructor(private readonly personasRolesService: PersonasRolesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new personas_roles' })
  @ApiResponse({ status: 201, description: 'The personas_roles has been successfully created.', type: PersonasRoles })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePersonasRolesDto): Promise<PersonasRoles> {
    return await this.personasRolesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all personas_roles records' })
  @ApiResponse({ status: 200, description: 'List of all personas_roles records.', type: [PersonasRoles] })
  async findAll(): Promise<PersonasRoles[]> {
    return await this.personasRolesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a personas_roles by id' })
  @ApiResponse({ status: 200, description: 'The personas_roles record.', type: PersonasRoles })
  @ApiResponse({ status: 404, description: 'PersonasRoles not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PersonasRoles> {
    return await this.personasRolesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a personas_roles' })
  @ApiResponse({ status: 200, description: 'The personas_roles has been successfully updated.', type: PersonasRoles })
  @ApiResponse({ status: 404, description: 'PersonasRoles not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePersonasRolesDto
  ): Promise<PersonasRoles> {
    return await this.personasRolesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a personas_roles' })
  @ApiResponse({ status: 204, description: 'The personas_roles has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PersonasRoles not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.personasRolesService.remove(id);
  }
}