import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUsuariosDto } from './dto/create-usuarios.dto';
import { UpdateUsuariosDto } from './dto/update-usuarios.dto';
import { Usuarios } from './entities/usuarios.entity';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuarios)
    private readonly usuariosRepository: Repository<Usuarios>,
  ) {}

  async create(createDto: CreateUsuariosDto): Promise<Usuarios> {
    const entity = this.usuariosRepository.create(createDto);
    return await this.usuariosRepository.save(entity);
  }

  async findAll(): Promise<Usuarios[]> {
    return await this.usuariosRepository.find();
  }

  async findOne(id_usuario: number): Promise<Usuarios> {
    const entity = await this.usuariosRepository.findOne({
      where: { id_usuario } as any,
    });

    if (!entity) {
      throw new NotFoundException(`Usuarios with id_usuario ${id_usuario} not found`);
    }

    return entity;
  }

  async update(id_usuario: number, updateDto: UpdateUsuariosDto): Promise<Usuarios> {
    const entity = await this.findOne(id_usuario);
    Object.assign(entity, updateDto);
    return await this.usuariosRepository.save(entity);
  }

  async remove(id_usuario: number): Promise<void> {
    const entity = await this.findOne(id_usuario);
    await this.usuariosRepository.remove(entity);
  }
}