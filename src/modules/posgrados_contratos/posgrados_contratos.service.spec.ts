import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PosgradosContratosService } from './posgrados_contratos.service';
import { PosgradosContratos } from './entities/posgrados_contratos.entity';

describe('PosgradosContratosService', () => {
  let service: PosgradosContratosService;
  let repository: Repository<PosgradosContratos>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PosgradosContratosService,
        {
          provide: getRepositoryToken(PosgradosContratos),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PosgradosContratosService>(PosgradosContratosService);
    repository = module.get<Repository<PosgradosContratos>>(getRepositoryToken(PosgradosContratos));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrados_contratos', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrados_contratos', async () => {
      const result = new PosgradosContratos();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrados_contratos', async () => {
      const createDto = {};
      const result = new PosgradosContratos();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});