import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateRolesDto } from './dto/create-roles.dto';
import { UpdateRolesDto } from './dto/update-roles.dto';
import { Roles } from './entities/roles.entity';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Roles)
    private readonly rolesRepository: Repository<Roles>,
  ) {}

  async create(createDto: CreateRolesDto): Promise<Roles> {
    const entity = this.rolesRepository.create(createDto);
    return await this.rolesRepository.save(entity);
  }

  async findAll(): Promise<Roles[]> {
    return await this.rolesRepository.find();
  }

  async findOne(id_rol: number): Promise<Roles> {
    const entity = await this.rolesRepository.findOne({
      where: { id_rol } as any,
    });

    if (!entity) {
      throw new NotFoundException(`Roles with id_rol ${id_rol} not found`);
    }

    return entity;
  }

  async update(id_rol: number, updateDto: UpdateRolesDto): Promise<Roles> {
    const entity = await this.findOne(id_rol);
    Object.assign(entity, updateDto);
    return await this.rolesRepository.save(entity);
  }

  async remove(id_rol: number): Promise<void> {
    const entity = await this.findOne(id_rol);
    await this.rolesRepository.remove(entity);
  }
}