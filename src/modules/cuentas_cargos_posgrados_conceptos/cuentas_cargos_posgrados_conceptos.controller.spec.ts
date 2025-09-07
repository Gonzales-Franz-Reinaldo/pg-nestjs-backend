import { Test, TestingModule } from '@nestjs/testing';
import { CuentasCargosPosgradosConceptosController } from './cuentas_cargos_posgrados_conceptos.controller';
import { CuentasCargosPosgradosConceptosService } from './cuentas_cargos_posgrados_conceptos.service';

describe('CuentasCargosPosgradosConceptosController', () => {
  let controller: CuentasCargosPosgradosConceptosController;
  let service: CuentasCargosPosgradosConceptosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CuentasCargosPosgradosConceptosController],
      providers: [
        {
          provide: CuentasCargosPosgradosConceptosService,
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

    controller = module.get<CuentasCargosPosgradosConceptosController>(CuentasCargosPosgradosConceptosController);
    service = module.get<CuentasCargosPosgradosConceptosService>(CuentasCargosPosgradosConceptosService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of cuentas_cargos_posgrados_conceptos', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single cuentas_cargos_posgrados_conceptos', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new cuentas_cargos_posgrados_conceptos', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});