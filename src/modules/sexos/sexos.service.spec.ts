import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SexosService } from './sexos.service';
import { Sexos } from './entities/sexos.entity';

describe('SexosService', () => {
  let service: SexosService;
  let repository: Repository<Sexos>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SexosService,
        {
          provide: getRepositoryToken(Sexos),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<SexosService>(SexosService);
    repository = module.get<Repository<Sexos>>(getRepositoryToken(Sexos));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of sexos', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single sexos', async () => {
      const result = new Sexos();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new sexos', async () => {
      const createDto = {};
      const result = new Sexos();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});