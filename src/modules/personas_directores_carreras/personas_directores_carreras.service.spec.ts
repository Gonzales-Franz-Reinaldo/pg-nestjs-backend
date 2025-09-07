import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PersonasDirectoresCarrerasService } from './personas_directores_carreras.service';
import { PersonasDirectoresCarreras } from './entities/personas_directores_carreras.entity';

describe('PersonasDirectoresCarrerasService', () => {
  let service: PersonasDirectoresCarrerasService;
  let repository: Repository<PersonasDirectoresCarreras>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PersonasDirectoresCarrerasService,
        {
          provide: getRepositoryToken(PersonasDirectoresCarreras),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PersonasDirectoresCarrerasService>(PersonasDirectoresCarrerasService);
    repository = module.get<Repository<PersonasDirectoresCarreras>>(getRepositoryToken(PersonasDirectoresCarreras));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of personas_directores_carreras', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single personas_directores_carreras', async () => {
      const result = new PersonasDirectoresCarreras();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new personas_directores_carreras', async () => {
      const createDto = {};
      const result = new PersonasDirectoresCarreras();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});