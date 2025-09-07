import { Test, TestingModule } from '@nestjs/testing';
import { PosgradosTransaccionesDetallesController } from './posgrados_transacciones_detalles.controller';
import { PosgradosTransaccionesDetallesService } from './posgrados_transacciones_detalles.service';

describe('PosgradosTransaccionesDetallesController', () => {
  let controller: PosgradosTransaccionesDetallesController;
  let service: PosgradosTransaccionesDetallesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PosgradosTransaccionesDetallesController],
      providers: [
        {
          provide: PosgradosTransaccionesDetallesService,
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

    controller = module.get<PosgradosTransaccionesDetallesController>(PosgradosTransaccionesDetallesController);
    service = module.get<PosgradosTransaccionesDetallesService>(PosgradosTransaccionesDetallesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrados_transacciones_detalles', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrados_transacciones_detalles', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrados_transacciones_detalles', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});