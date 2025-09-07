import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PersonasDecanosService } from './personas_decanos.service';
import { PersonasDecanos } from './entities/personas_decanos.entity';

describe('PersonasDecanosService', () => {
  let service: PersonasDecanosService;
  let repository: Repository<PersonasDecanos>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PersonasDecanosService,
        {
          provide: getRepositoryToken(PersonasDecanos),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PersonasDecanosService>(PersonasDecanosService);
    repository = module.get<Repository<PersonasDecanos>>(getRepositoryToken(PersonasDecanos));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of personas_decanos', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single personas_decanos', async () => {
      const result = new PersonasDecanos();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new personas_decanos', async () => {
      const createDto = {};
      const result = new PersonasDecanos();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});