import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PersonasAlumnosPosgradosService } from './personas_alumnos_posgrados.service';
import { PersonasAlumnosPosgrados } from './entities/personas_alumnos_posgrados.entity';

describe('PersonasAlumnosPosgradosService', () => {
  let service: PersonasAlumnosPosgradosService;
  let repository: Repository<PersonasAlumnosPosgrados>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PersonasAlumnosPosgradosService,
        {
          provide: getRepositoryToken(PersonasAlumnosPosgrados),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PersonasAlumnosPosgradosService>(PersonasAlumnosPosgradosService);
    repository = module.get<Repository<PersonasAlumnosPosgrados>>(getRepositoryToken(PersonasAlumnosPosgrados));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of personas_alumnos_posgrados', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single personas_alumnos_posgrados', async () => {
      const result = new PersonasAlumnosPosgrados();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new personas_alumnos_posgrados', async () => {
      const createDto = {};
      const result = new PersonasAlumnosPosgrados();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});