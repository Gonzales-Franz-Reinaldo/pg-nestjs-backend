import { Test, TestingModule } from '@nestjs/testing';
import { PosgradosContratosDetallesDesgloseController } from './posgrados_contratos_detalles_desglose.controller';
import { PosgradosContratosDetallesDesgloseService } from './posgrados_contratos_detalles_desglose.service';

describe('PosgradosContratosDetallesDesgloseController', () => {
  let controller: PosgradosContratosDetallesDesgloseController;
  let service: PosgradosContratosDetallesDesgloseService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PosgradosContratosDetallesDesgloseController],
      providers: [
        {
          provide: PosgradosContratosDetallesDesgloseService,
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

    controller = module.get<PosgradosContratosDetallesDesgloseController>(PosgradosContratosDetallesDesgloseController);
    service = module.get<PosgradosContratosDetallesDesgloseService>(PosgradosContratosDetallesDesgloseService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrados_contratos_detalles_desglose', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrados_contratos_detalles_desglose', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrados_contratos_detalles_desglose', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});