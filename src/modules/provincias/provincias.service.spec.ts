import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProvinciasService } from './provincias.service';
import { Provincias } from './entities/provincias.entity';

describe('ProvinciasService', () => {
  let service: ProvinciasService;
  let repository: Repository<Provincias>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProvinciasService,
        {
          provide: getRepositoryToken(Provincias),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<ProvinciasService>(ProvinciasService);
    repository = module.get<Repository<Provincias>>(getRepositoryToken(Provincias));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of provincias', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single provincias', async () => {
      const result = new Provincias();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new provincias', async () => {
      const createDto = {};
      const result = new Provincias();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});