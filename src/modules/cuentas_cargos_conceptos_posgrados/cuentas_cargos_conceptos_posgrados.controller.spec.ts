import { Test, TestingModule } from '@nestjs/testing';
import { CuentasCargosConceptosPosgradosController } from './cuentas_cargos_conceptos_posgrados.controller';
import { CuentasCargosConceptosPosgradosService } from './cuentas_cargos_conceptos_posgrados.service';

describe('CuentasCargosConceptosPosgradosController', () => {
  let controller: CuentasCargosConceptosPosgradosController;
  let service: CuentasCargosConceptosPosgradosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CuentasCargosConceptosPosgradosController],
      providers: [
        {
          provide: CuentasCargosConceptosPosgradosService,
          useValue: {
            findAll: jest.fn(),
            findOne: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
            remove: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<CuentasCargosConceptosPosgradosController>(CuentasCargosConceptosPosgradosController);
    service = module.get<CuentasCargosConceptosPosgradosService>(CuentasCargosConceptosPosgradosService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of cuentas_cargos_conceptos_posgrados', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single cuentas_cargos_conceptos_posgrados', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new cuentas_cargos_conceptos_posgrados', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});