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
import { MenusPrincipalesService } from './menus_principales.service';
import { CreateMenusPrincipalesDto } from './dto/create-menus_principales.dto';
import { UpdateMenusPrincipalesDto } from './dto/update-menus_principales.dto';
import { MenusPrincipales } from './entities/menus_principales.entity';

@ApiTags('menus_principales')
@Controller('menus_principales')
export class MenusPrincipalesController {
  constructor(private readonly menusPrincipalesService: MenusPrincipalesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new menus_principales' })
  @ApiResponse({ status: 201, description: 'The menus_principales has been successfully created.', type: MenusPrincipales })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateMenusPrincipalesDto): Promise<MenusPrincipales> {
    return await this.menusPrincipalesService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all menus_principales records' })
  @ApiResponse({ status: 200, description: 'List of all menus_principales records.', type: [MenusPrincipales] })
  async findAll(): Promise<MenusPrincipales[]> {
    return await this.menusPrincipalesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a menus_principales by id' })
  @ApiResponse({ status: 200, description: 'The menus_principales record.', type: MenusPrincipales })
  @ApiResponse({ status: 404, description: 'MenusPrincipales not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<MenusPrincipales> {
    return await this.menusPrincipalesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a menus_principales' })
  @ApiResponse({ status: 200, description: 'The menus_principales has been successfully updated.', type: MenusPrincipales })
  @ApiResponse({ status: 404, description: 'MenusPrincipales not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateMenusPrincipalesDto
  ): Promise<MenusPrincipales> {
    return await this.menusPrincipalesService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a menus_principales' })
  @ApiResponse({ status: 204, description: 'The menus_principales has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'MenusPrincipales not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.menusPrincipalesService.remove(id);
  }
}