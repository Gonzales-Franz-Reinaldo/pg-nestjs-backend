import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ModulosService } from './modulos.service';
import { Modulos } from './entities/modulos.entity';

describe('ModulosService', () => {
  let service: ModulosService;
  let repository: Repository<Modulos>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ModulosService,
        {
          provide: getRepositoryToken(Modulos),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<ModulosService>(ModulosService);
    repository = module.get<Repository<Modulos>>(getRepositoryToken(Modulos));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of modulos', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single modulos', async () => {
      const result = new Modulos();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new modulos', async () => {
      const createDto = {};
      const result = new Modulos();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});