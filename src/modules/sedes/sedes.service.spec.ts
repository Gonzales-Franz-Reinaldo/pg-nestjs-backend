import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SedesService } from './sedes.service';
import { Sedes } from './entities/sedes.entity';

describe('SedesService', () => {
  let service: SedesService;
  let repository: Repository<Sedes>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SedesService,
        {
          provide: getRepositoryToken(Sedes),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<SedesService>(SedesService);
    repository = module.get<Repository<Sedes>>(getRepositoryToken(Sedes));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of sedes', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single sedes', async () => {
      const result = new Sedes();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new sedes', async () => {
      const createDto = {};
      const result = new Sedes();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});