import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PersonasDocentesService } from './personas_docentes.service';
import { PersonasDocentes } from './entities/personas_docentes.entity';

describe('PersonasDocentesService', () => {
  let service: PersonasDocentesService;
  let repository: Repository<PersonasDocentes>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PersonasDocentesService,
        {
          provide: getRepositoryToken(PersonasDocentes),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PersonasDocentesService>(PersonasDocentesService);
    repository = module.get<Repository<PersonasDocentes>>(getRepositoryToken(PersonasDocentes));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of personas_docentes', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single personas_docentes', async () => {
      const result = new PersonasDocentes();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new personas_docentes', async () => {
      const createDto = {};
      const result = new PersonasDocentes();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});