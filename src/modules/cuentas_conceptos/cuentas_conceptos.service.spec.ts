import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CuentasConceptosService } from './cuentas_conceptos.service';
import { CuentasConceptos } from './entities/cuentas_conceptos.entity';

describe('CuentasConceptosService', () => {
  let service: CuentasConceptosService;
  let repository: Repository<CuentasConceptos>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CuentasConceptosService,
        {
          provide: getRepositoryToken(CuentasConceptos),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<CuentasConceptosService>(CuentasConceptosService);
    repository = module.get<Repository<CuentasConceptos>>(getRepositoryToken(CuentasConceptos));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of cuentas_conceptos', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single cuentas_conceptos', async () => {
      const result = new CuentasConceptos();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new cuentas_conceptos', async () => {
      const createDto = {};
      const result = new CuentasConceptos();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});