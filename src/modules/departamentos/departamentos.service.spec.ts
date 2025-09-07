import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DepartamentosService } from './departamentos.service';
import { Departamentos } from './entities/departamentos.entity';

describe('DepartamentosService', () => {
  let service: DepartamentosService;
  let repository: Repository<Departamentos>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DepartamentosService,
        {
          provide: getRepositoryToken(Departamentos),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<DepartamentosService>(DepartamentosService);
    repository = module.get<Repository<Departamentos>>(getRepositoryToken(Departamentos));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of departamentos', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single departamentos', async () => {
      const result = new Departamentos();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new departamentos', async () => {
      const createDto = {};
      const result = new Departamentos();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});