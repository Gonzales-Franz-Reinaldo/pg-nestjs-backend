import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePersonasRolesDto } from './dto/create-personas_roles.dto';
import { UpdatePersonasRolesDto } from './dto/update-personas_roles.dto';
import { PersonasRoles } from './entities/personas_roles.entity';

@Injectable()
export class PersonasRolesService {
  constructor(
    @InjectRepository(PersonasRoles)
    private readonly personasRolesRepository: Repository<PersonasRoles>,
  ) {}

  async create(createDto: CreatePersonasRolesDto): Promise<PersonasRoles> {
    const entity = this.personasRolesRepository.create(createDto);
    return await this.personasRolesRepository.save(entity);
  }

  async findAll(): Promise<PersonasRoles[]> {
    return await this.personasRolesRepository.find();
  }

  async findOne(id_persona_rol: number): Promise<PersonasRoles> {
    const entity = await this.personasRolesRepository.findOne({
      where: { id_persona_rol } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PersonasRoles with id_persona_rol ${id_persona_rol} not found`);
    }

    return entity;
  }

  async update(id_persona_rol: number, updateDto: UpdatePersonasRolesDto): Promise<PersonasRoles> {
    const entity = await this.findOne(id_persona_rol);
    Object.assign(entity, updateDto);
    return await this.personasRolesRepository.save(entity);
  }

  async remove(id_persona_rol: number): Promise<void> {
    const entity = await this.findOne(id_persona_rol);
    await this.personasRolesRepository.remove(entity);
  }
}