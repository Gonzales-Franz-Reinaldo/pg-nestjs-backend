import { Test, TestingModule } from '@nestjs/testing';
import { CuentasCargosPosgradosController } from './cuentas_cargos_posgrados.controller';
import { CuentasCargosPosgradosService } from './cuentas_cargos_posgrados.service';

describe('CuentasCargosPosgradosController', () => {
  let controller: CuentasCargosPosgradosController;
  let service: CuentasCargosPosgradosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CuentasCargosPosgradosController],
      providers: [
        {
          provide: CuentasCargosPosgradosService,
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

    controller = module.get<CuentasCargosPosgradosController>(CuentasCargosPosgradosController);
    service = module.get<CuentasCargosPosgradosService>(CuentasCargosPosgradosService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of cuentas_cargos_posgrados', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single cuentas_cargos_posgrados', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new cuentas_cargos_posgrados', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});