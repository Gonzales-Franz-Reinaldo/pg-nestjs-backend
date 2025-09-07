import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateRolesMenusPrincipalesDto } from './dto/create-roles_menus_principales.dto';
import { UpdateRolesMenusPrincipalesDto } from './dto/update-roles_menus_principales.dto';
import { RolesMenusPrincipales } from './entities/roles_menus_principales.entity';

@Injectable()
export class RolesMenusPrincipalesService {
  constructor(
    @InjectRepository(RolesMenusPrincipales)
    private readonly rolesMenusPrincipalesRepository: Repository<RolesMenusPrincipales>,
  ) {}

  async create(createDto: CreateRolesMenusPrincipalesDto): Promise<RolesMenusPrincipales> {
    const entity = this.rolesMenusPrincipalesRepository.create(createDto);
    return await this.rolesMenusPrincipalesRepository.save(entity);
  }

  async findAll(): Promise<RolesMenusPrincipales[]> {
    return await this.rolesMenusPrincipalesRepository.find();
  }

  async findOne(id_rol_menu_principal: number): Promise<RolesMenusPrincipales> {
    const entity = await this.rolesMenusPrincipalesRepository.findOne({
      where: { id_rol_menu_principal } as any,
    });

    if (!entity) {
      throw new NotFoundException(`RolesMenusPrincipales with id_rol_menu_principal ${id_rol_menu_principal} not found`);
    }

    return entity;
  }

  async update(id_rol_menu_principal: number, updateDto: UpdateRolesMenusPrincipalesDto): Promise<RolesMenusPrincipales> {
    const entity = await this.findOne(id_rol_menu_principal);
    Object.assign(entity, updateDto);
    return await this.rolesMenusPrincipalesRepository.save(entity);
  }

  async remove(id_rol_menu_principal: number): Promise<void> {
    const entity = await this.findOne(id_rol_menu_principal);
    await this.rolesMenusPrincipalesRepository.remove(entity);
  }
}