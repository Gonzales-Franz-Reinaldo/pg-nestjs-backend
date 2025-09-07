import { Test, TestingModule } from '@nestjs/testing';
import { GestionesPeriodosController } from './gestiones_periodos.controller';
import { GestionesPeriodosService } from './gestiones_periodos.service';

describe('GestionesPeriodosController', () => {
  let controller: GestionesPeriodosController;
  let service: GestionesPeriodosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GestionesPeriodosController],
      providers: [
        {
          provide: GestionesPeriodosService,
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

    controller = module.get<GestionesPeriodosController>(GestionesPeriodosController);
    service = module.get<GestionesPeriodosService>(GestionesPeriodosService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of gestiones_periodos', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single gestiones_periodos', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new gestiones_periodos', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});