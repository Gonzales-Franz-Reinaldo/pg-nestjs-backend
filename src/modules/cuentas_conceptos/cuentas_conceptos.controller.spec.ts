import { Test, TestingModule } from '@nestjs/testing';
import { CuentasConceptosController } from './cuentas_conceptos.controller';
import { CuentasConceptosService } from './cuentas_conceptos.service';

describe('CuentasConceptosController', () => {
  let controller: CuentasConceptosController;
  let service: CuentasConceptosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CuentasConceptosController],
      providers: [
        {
          provide: CuentasConceptosService,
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

    controller = module.get<CuentasConceptosController>(CuentasConceptosController);
    service = module.get<CuentasConceptosService>(CuentasConceptosService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of cuentas_conceptos', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single cuentas_conceptos', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new cuentas_conceptos', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});