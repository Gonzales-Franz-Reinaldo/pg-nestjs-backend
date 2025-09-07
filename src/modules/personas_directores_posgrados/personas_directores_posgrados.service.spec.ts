import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PersonasDirectoresPosgradosService } from './personas_directores_posgrados.service';
import { PersonasDirectoresPosgrados } from './entities/personas_directores_posgrados.entity';

describe('PersonasDirectoresPosgradosService', () => {
  let service: PersonasDirectoresPosgradosService;
  let repository: Repository<PersonasDirectoresPosgrados>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PersonasDirectoresPosgradosService,
        {
          provide: getRepositoryToken(PersonasDirectoresPosgrados),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PersonasDirectoresPosgradosService>(PersonasDirectoresPosgradosService);
    repository = module.get<Repository<PersonasDirectoresPosgrados>>(getRepositoryToken(PersonasDirectoresPosgrados));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of personas_directores_posgrados', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single personas_directores_posgrados', async () => {
      const result = new PersonasDirectoresPosgrados();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new personas_directores_posgrados', async () => {
      const createDto = {};
      const result = new PersonasDirectoresPosgrados();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});