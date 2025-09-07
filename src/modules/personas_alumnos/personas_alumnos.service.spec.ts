import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PersonasAlumnosService } from './personas_alumnos.service';
import { PersonasAlumnos } from './entities/personas_alumnos.entity';

describe('PersonasAlumnosService', () => {
  let service: PersonasAlumnosService;
  let repository: Repository<PersonasAlumnos>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PersonasAlumnosService,
        {
          provide: getRepositoryToken(PersonasAlumnos),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PersonasAlumnosService>(PersonasAlumnosService);
    repository = module.get<Repository<PersonasAlumnos>>(getRepositoryToken(PersonasAlumnos));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of personas_alumnos', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single personas_alumnos', async () => {
      const result = new PersonasAlumnos();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new personas_alumnos', async () => {
      const createDto = {};
      const result = new PersonasAlumnos();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});