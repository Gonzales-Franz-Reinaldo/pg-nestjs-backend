import { Test, TestingModule } from '@nestjs/testing';
import { PosgradosTransaccionesDetallesDesgloseController } from './posgrados_transacciones_detalles_desglose.controller';
import { PosgradosTransaccionesDetallesDesgloseService } from './posgrados_transacciones_detalles_desglose.service';

describe('PosgradosTransaccionesDetallesDesgloseController', () => {
  let controller: PosgradosTransaccionesDetallesDesgloseController;
  let service: PosgradosTransaccionesDetallesDesgloseService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PosgradosTransaccionesDetallesDesgloseController],
      providers: [
        {
          provide: PosgradosTransaccionesDetallesDesgloseService,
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

    controller = module.get<PosgradosTransaccionesDetallesDesgloseController>(PosgradosTransaccionesDetallesDesgloseController);
    service = module.get<PosgradosTransaccionesDetallesDesgloseService>(PosgradosTransaccionesDetallesDesgloseService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrados_transacciones_detalles_desglose', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrados_transacciones_detalles_desglose', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrados_transacciones_detalles_desglose', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});