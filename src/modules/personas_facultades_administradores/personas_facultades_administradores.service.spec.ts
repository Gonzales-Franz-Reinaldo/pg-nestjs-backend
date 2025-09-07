import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PersonasFacultadesAdministradoresService } from './personas_facultades_administradores.service';
import { PersonasFacultadesAdministradores } from './entities/personas_facultades_administradores.entity';

describe('PersonasFacultadesAdministradoresService', () => {
  let service: PersonasFacultadesAdministradoresService;
  let repository: Repository<PersonasFacultadesAdministradores>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PersonasFacultadesAdministradoresService,
        {
          provide: getRepositoryToken(PersonasFacultadesAdministradores),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PersonasFacultadesAdministradoresService>(PersonasFacultadesAdministradoresService);
    repository = module.get<Repository<PersonasFacultadesAdministradores>>(getRepositoryToken(PersonasFacultadesAdministradores));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of personas_facultades_administradores', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single personas_facultades_administradores', async () => {
      const result = new PersonasFacultadesAdministradores();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new personas_facultades_administradores', async () => {
      const createDto = {};
      const result = new PersonasFacultadesAdministradores();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});