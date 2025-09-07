import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMenusPrincipalesDto } from './dto/create-menus_principales.dto';
import { UpdateMenusPrincipalesDto } from './dto/update-menus_principales.dto';
import { MenusPrincipales } from './entities/menus_principales.entity';

@Injectable()
export class MenusPrincipalesService {
  constructor(
    @InjectRepository(MenusPrincipales)
    private readonly menusPrincipalesRepository: Repository<MenusPrincipales>,
  ) {}

  async create(createDto: CreateMenusPrincipalesDto): Promise<MenusPrincipales> {
    const entity = this.menusPrincipalesRepository.create(createDto);
    return await this.menusPrincipalesRepository.save(entity);
  }

  async findAll(): Promise<MenusPrincipales[]> {
    return await this.menusPrincipalesRepository.find();
  }

  async findOne(id_menu_principal: number): Promise<MenusPrincipales> {
    const entity = await this.menusPrincipalesRepository.findOne({
      where: { id_menu_principal } as any,
    });

    if (!entity) {
      throw new NotFoundException(`MenusPrincipales with id_menu_principal ${id_menu_principal} not found`);
    }

    return entity;
  }

  async update(id_menu_principal: number, updateDto: UpdateMenusPrincipalesDto): Promise<MenusPrincipales> {
    const entity = await this.findOne(id_menu_principal);
    Object.assign(entity, updateDto);
    return await this.menusPrincipalesRepository.save(entity);
  }

  async remove(id_menu_principal: number): Promise<void> {
    const entity = await this.findOne(id_menu_principal);
    await this.menusPrincipalesRepository.remove(entity);
  }
}