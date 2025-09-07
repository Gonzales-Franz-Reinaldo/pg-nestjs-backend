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
import { MenusService } from './menus.service';
import { CreateMenusDto } from './dto/create-menus.dto';
import { UpdateMenusDto } from './dto/update-menus.dto';
import { Menus } from './entities/menus.entity';

@ApiTags('menus')
@Controller('menus')
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new menus' })
  @ApiResponse({ status: 201, description: 'The menus has been successfully created.', type: Menus })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 409, description: 'Conflict - Record already exists.' })
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDto: CreateMenusDto): Promise<Menus> {
    return await this.menusService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all menus records' })
  @ApiResponse({ status: 200, description: 'List of all menus records.', type: [Menus] })
  async findAll(): Promise<Menus[]> {
    return await this.menusService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a menus by id' })
  @ApiResponse({ status: 200, description: 'The menus record.', type: Menus })
  @ApiResponse({ status: 404, description: 'Menus not found.' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Menus> {
    return await this.menusService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a menus' })
  @ApiResponse({ status: 200, description: 'The menus has been successfully updated.', type: Menus })
  @ApiResponse({ status: 404, description: 'Menus not found.' })
  @ApiResponse({ status: 409, description: 'Conflict - Update failed.' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateMenusDto
  ): Promise<Menus> {
    return await this.menusService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a menus' })
  @ApiResponse({ status: 204, description: 'The menus has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Menus not found.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.menusService.remove(id);
  }
}