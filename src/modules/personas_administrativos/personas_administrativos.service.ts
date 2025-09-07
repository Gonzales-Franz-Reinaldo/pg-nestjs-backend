import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePersonasAdministrativosDto } from './dto/create-personas_administrativos.dto';
import { UpdatePersonasAdministrativosDto } from './dto/update-personas_administrativos.dto';
import { PersonasAdministrativos } from './entities/personas_administrativos.entity';

@Injectable()
export class PersonasAdministrativosService {
  constructor(
    @InjectRepository(PersonasAdministrativos)
    private readonly personasAdministrativosRepository: Repository<PersonasAdministrativos>,
  ) {}

  async create(createDto: CreatePersonasAdministrativosDto): Promise<PersonasAdministrativos> {
    const entity = this.personasAdministrativosRepository.create(createDto);
    return await this.personasAdministrativosRepository.save(entity);
  }

  async findAll(): Promise<PersonasAdministrativos[]> {
    return await this.personasAdministrativosRepository.find();
  }

  async findOne(id_persona_administrativo: number): Promise<PersonasAdministrativos> {
    const entity = await this.personasAdministrativosRepository.findOne({
      where: { id_persona_administrativo } as any,
    });

    if (!entity) {
      throw new NotFoundException(`PersonasAdministrativos with id_persona_administrativo ${id_persona_administrativo} not found`);
    }

    return entity;
  }

  async update(id_persona_administrativo: number, updateDto: UpdatePersonasAdministrativosDto): Promise<PersonasAdministrativos> {
    const entity = await this.findOne(id_persona_administrativo);
    Object.assign(entity, updateDto);
    return await this.personasAdministrativosRepository.save(entity);
  }

  async remove(id_persona_administrativo: number): Promise<void> {
    const entity = await this.findOne(id_persona_administrativo);
    await this.personasAdministrativosRepository.remove(entity);
  }
}