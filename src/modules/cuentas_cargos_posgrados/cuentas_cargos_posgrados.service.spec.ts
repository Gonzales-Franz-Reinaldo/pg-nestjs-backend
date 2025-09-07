import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CuentasCargosPosgradosService } from './cuentas_cargos_posgrados.service';
import { CuentasCargosPosgrados } from './entities/cuentas_cargos_posgrados.entity';

describe('CuentasCargosPosgradosService', () => {
  let service: CuentasCargosPosgradosService;
  let repository: Repository<CuentasCargosPosgrados>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CuentasCargosPosgradosService,
        {
          provide: getRepositoryToken(CuentasCargosPosgrados),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<CuentasCargosPosgradosService>(CuentasCargosPosgradosService);
    repository = module.get<Repository<CuentasCargosPosgrados>>(getRepositoryToken(CuentasCargosPosgrados));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of cuentas_cargos_posgrados', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single cuentas_cargos_posgrados', async () => {
      const result = new CuentasCargosPosgrados();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new cuentas_cargos_posgrados', async () => {
      const createDto = {};
      const result = new CuentasCargosPosgrados();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});