import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CuentasCargosPosgradosConceptosService } from './cuentas_cargos_posgrados_conceptos.service';
import { CuentasCargosPosgradosConceptos } from './entities/cuentas_cargos_posgrados_conceptos.entity';

describe('CuentasCargosPosgradosConceptosService', () => {
  let service: CuentasCargosPosgradosConceptosService;
  let repository: Repository<CuentasCargosPosgradosConceptos>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CuentasCargosPosgradosConceptosService,
        {
          provide: getRepositoryToken(CuentasCargosPosgradosConceptos),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<CuentasCargosPosgradosConceptosService>(CuentasCargosPosgradosConceptosService);
    repository = module.get<Repository<CuentasCargosPosgradosConceptos>>(getRepositoryToken(CuentasCargosPosgradosConceptos));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of cuentas_cargos_posgrados_conceptos', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single cuentas_cargos_posgrados_conceptos', async () => {
      const result = new CuentasCargosPosgradosConceptos();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new cuentas_cargos_posgrados_conceptos', async () => {
      const createDto = {};
      const result = new CuentasCargosPosgradosConceptos();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});