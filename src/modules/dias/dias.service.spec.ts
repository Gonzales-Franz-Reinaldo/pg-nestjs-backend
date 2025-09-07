import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DiasService } from './dias.service';
import { Dias } from './entities/dias.entity';

describe('DiasService', () => {
  let service: DiasService;
  let repository: Repository<Dias>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DiasService,
        {
          provide: getRepositoryToken(Dias),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<DiasService>(DiasService);
    repository = module.get<Repository<Dias>>(getRepositoryToken(Dias));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of dias', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single dias', async () => {
      const result = new Dias();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new dias', async () => {
      const createDto = {};
      const result = new Dias();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});