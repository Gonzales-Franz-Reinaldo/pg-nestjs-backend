import { Test, TestingModule } from '@nestjs/testing';
import { PosgradosContratosDetallesController } from './posgrados_contratos_detalles.controller';
import { PosgradosContratosDetallesService } from './posgrados_contratos_detalles.service';

describe('PosgradosContratosDetallesController', () => {
  let controller: PosgradosContratosDetallesController;
  let service: PosgradosContratosDetallesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PosgradosContratosDetallesController],
      providers: [
        {
          provide: PosgradosContratosDetallesService,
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

    controller = module.get<PosgradosContratosDetallesController>(PosgradosContratosDetallesController);
    service = module.get<PosgradosContratosDetallesService>(PosgradosContratosDetallesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrados_contratos_detalles', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrados_contratos_detalles', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrados_contratos_detalles', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});