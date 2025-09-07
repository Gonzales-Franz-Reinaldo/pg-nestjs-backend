import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CuentasCargosConceptosPosgradosService } from './cuentas_cargos_conceptos_posgrados.service';
import { CuentasCargosConceptosPosgrados } from './entities/cuentas_cargos_conceptos_posgrados.entity';

describe('CuentasCargosConceptosPosgradosService', () => {
  let service: CuentasCargosConceptosPosgradosService;
  let repository: Repository<CuentasCargosConceptosPosgrados>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CuentasCargosConceptosPosgradosService,
        {
          provide: getRepositoryToken(CuentasCargosConceptosPosgrados),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<CuentasCargosConceptosPosgradosService>(CuentasCargosConceptosPosgradosService);
    repository = module.get<Repository<CuentasCargosConceptosPosgrados>>(getRepositoryToken(CuentasCargosConceptosPosgrados));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of cuentas_cargos_conceptos_posgrados', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single cuentas_cargos_conceptos_posgrados', async () => {
      const result = new CuentasCargosConceptosPosgrados();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new cuentas_cargos_conceptos_posgrados', async () => {
      const createDto = {};
      const result = new CuentasCargosConceptosPosgrados();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});