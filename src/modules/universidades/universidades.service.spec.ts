import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UniversidadesService } from './universidades.service';
import { Universidades } from './entities/universidades.entity';

describe('UniversidadesService', () => {
  let service: UniversidadesService;
  let repository: Repository<Universidades>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UniversidadesService,
        {
          provide: getRepositoryToken(Universidades),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<UniversidadesService>(UniversidadesService);
    repository = module.get<Repository<Universidades>>(getRepositoryToken(Universidades));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of universidades', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single universidades', async () => {
      const result = new Universidades();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new universidades', async () => {
      const createDto = {};
      const result = new Universidades();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});