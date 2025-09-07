import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMenusDto } from './dto/create-menus.dto';
import { UpdateMenusDto } from './dto/update-menus.dto';
import { Menus } from './entities/menus.entity';

@Injectable()
export class MenusService {
  constructor(
    @InjectRepository(Menus)
    private readonly menusRepository: Repository<Menus>,
  ) {}

  async create(createDto: CreateMenusDto): Promise<Menus> {
    const entity = this.menusRepository.create(createDto);
    return await this.menusRepository.save(entity);
  }

  async findAll(): Promise<Menus[]> {
    return await this.menusRepository.find();
  }

  async findOne(id_menu: number): Promise<Menus> {
    const entity = await this.menusRepository.findOne({
      where: { id_menu } as any,
    });

    if (!entity) {
      throw new NotFoundException(`Menus with id_menu ${id_menu} not found`);
    }

    return entity;
  }

  async update(id_menu: number, updateDto: UpdateMenusDto): Promise<Menus> {
    const entity = await this.findOne(id_menu);
    Object.assign(entity, updateDto);
    return await this.menusRepository.save(entity);
  }

  async remove(id_menu: number): Promise<void> {
    const entity = await this.findOne(id_menu);
    await this.menusRepository.remove(entity);
  }
}