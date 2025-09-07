import { Test, TestingModule } from '@nestjs/testing';
import { PosgradosTransaccionesController } from './posgrados_transacciones.controller';
import { PosgradosTransaccionesService } from './posgrados_transacciones.service';

describe('PosgradosTransaccionesController', () => {
  let controller: PosgradosTransaccionesController;
  let service: PosgradosTransaccionesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PosgradosTransaccionesController],
      providers: [
        {
          provide: PosgradosTransaccionesService,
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

    controller = module.get<PosgradosTransaccionesController>(PosgradosTransaccionesController);
    service = module.get<PosgradosTransaccionesService>(PosgradosTransaccionesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrados_transacciones', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrados_transacciones', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrados_transacciones', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});