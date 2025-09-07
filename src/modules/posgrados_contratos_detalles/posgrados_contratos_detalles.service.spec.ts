import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PosgradosContratosDetallesService } from './posgrados_contratos_detalles.service';
import { PosgradosContratosDetalles } from './entities/posgrados_contratos_detalles.entity';

describe('PosgradosContratosDetallesService', () => {
  let service: PosgradosContratosDetallesService;
  let repository: Repository<PosgradosContratosDetalles>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PosgradosContratosDetallesService,
        {
          provide: getRepositoryToken(PosgradosContratosDetalles),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PosgradosContratosDetallesService>(PosgradosContratosDetallesService);
    repository = module.get<Repository<PosgradosContratosDetalles>>(getRepositoryToken(PosgradosContratosDetalles));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrados_contratos_detalles', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrados_contratos_detalles', async () => {
      const result = new PosgradosContratosDetalles();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrados_contratos_detalles', async () => {
      const createDto = {};
      const result = new PosgradosContratosDetalles();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});