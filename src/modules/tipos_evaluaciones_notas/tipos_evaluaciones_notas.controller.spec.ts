import { Test, TestingModule } from '@nestjs/testing';
import { TiposEvaluacionesNotasController } from './tipos_evaluaciones_notas.controller';
import { TiposEvaluacionesNotasService } from './tipos_evaluaciones_notas.service';

describe('TiposEvaluacionesNotasController', () => {
  let controller: TiposEvaluacionesNotasController;
  let service: TiposEvaluacionesNotasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TiposEvaluacionesNotasController],
      providers: [
        {
          provide: TiposEvaluacionesNotasService,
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

    controller = module.get<TiposEvaluacionesNotasController>(TiposEvaluacionesNotasController);
    service = module.get<TiposEvaluacionesNotasService>(TiposEvaluacionesNotasService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of tipos_evaluaciones_notas', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single tipos_evaluaciones_notas', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new tipos_evaluaciones_notas', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});