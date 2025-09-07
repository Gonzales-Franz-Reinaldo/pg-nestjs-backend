import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TiposPersonasService } from './tipos_personas.service';
import { TiposPersonas } from './entities/tipos_personas.entity';

describe('TiposPersonasService', () => {
  let service: TiposPersonasService;
  let repository: Repository<TiposPersonas>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TiposPersonasService,
        {
          provide: getRepositoryToken(TiposPersonas),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<TiposPersonasService>(TiposPersonasService);
    repository = module.get<Repository<TiposPersonas>>(getRepositoryToken(TiposPersonas));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of tipos_personas', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single tipos_personas', async () => {
      const result = new TiposPersonas();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new tipos_personas', async () => {
      const createDto = {};
      const result = new TiposPersonas();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});