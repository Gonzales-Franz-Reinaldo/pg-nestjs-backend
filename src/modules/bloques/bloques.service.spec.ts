import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BloquesService } from './bloques.service';
import { Bloques } from './entities/bloques.entity';

describe('BloquesService', () => {
  let service: BloquesService;
  let repository: Repository<Bloques>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BloquesService,
        {
          provide: getRepositoryToken(Bloques),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<BloquesService>(BloquesService);
    repository = module.get<Repository<Bloques>>(getRepositoryToken(Bloques));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of bloques', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single bloques', async () => {
      const result = new Bloques();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new bloques', async () => {
      const createDto = {};
      const result = new Bloques();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});