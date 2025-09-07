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
import { PersonasAdministrativosService } from './personas_administrativos.service';
import { CreatePersonasAdministrativosDto } from './dto/create-personas_administrativos.dto';
import { UpdatePersonasAdministrativosDto } from './dto/update-personas_administrativos.dto';
import { PersonasAdministrativos } from './entities/personas_administrativos.entity';

@ApiTags('personas_administrativos')
@Controller('personas_administrativos')
export class PersonasAdministrativosController {
  constructor(private readonly personasAdministrativosService: PersonasAdministrativosService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new personas_administrativos' })
  @ApiResponse({ status: 201, description: 'The personas_administrativos has been successfully created.', type: PersonasAdministrativos })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreatePersonasAdministrativosDto): Promise<PersonasAdministrativos> {
    return await this.personasAdministrativosService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all personas_administrativos records' })
  @ApiResponse({ status: 200, description: 'List of all personas_administrativos records.', type: [PersonasAdministrativos] })
  async findAll(): Promise<PersonasAdministrativos[]> {
    return await this.personasAdministrativosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a personas_administrativos by id' })
  @ApiResponse({ status: 200, description: 'The personas_administrativos record.', type: PersonasAdministrativos })
  @ApiResponse({ status: 404, description: 'PersonasAdministrativos not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PersonasAdministrativos> {
    return await this.personasAdministrativosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a personas_administrativos' })
  @ApiResponse({ status: 200, description: 'The personas_administrativos has been successfully updated.', type: PersonasAdministrativos })
  @ApiResponse({ status: 404, description: 'PersonasAdministrativos not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePersonasAdministrativosDto
  ): Promise<PersonasAdministrativos> {
    return await this.personasAdministrativosService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a personas_administrativos' })
  @ApiResponse({ status: 204, description: 'The personas_administrativos has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'PersonasAdministrativos not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.personasAdministrativosService.remove(id);
  }
}