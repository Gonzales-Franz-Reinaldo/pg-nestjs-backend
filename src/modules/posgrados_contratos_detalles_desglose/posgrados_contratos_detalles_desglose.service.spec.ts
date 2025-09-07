import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PosgradosContratosDetallesDesgloseService } from './posgrados_contratos_detalles_desglose.service';
import { PosgradosContratosDetallesDesglose } from './entities/posgrados_contratos_detalles_desglose.entity';

describe('PosgradosContratosDetallesDesgloseService', () => {
  let service: PosgradosContratosDetallesDesgloseService;
  let repository: Repository<PosgradosContratosDetallesDesglose>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PosgradosContratosDetallesDesgloseService,
        {
          provide: getRepositoryToken(PosgradosContratosDetallesDesglose),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PosgradosContratosDetallesDesgloseService>(PosgradosContratosDetallesDesgloseService);
    repository = module.get<Repository<PosgradosContratosDetallesDesglose>>(getRepositoryToken(PosgradosContratosDetallesDesglose));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrados_contratos_detalles_desglose', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrados_contratos_detalles_desglose', async () => {
      const result = new PosgradosContratosDetallesDesglose();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrados_contratos_detalles_desglose', async () => {
      const createDto = {};
      const result = new PosgradosContratosDetallesDesglose();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});