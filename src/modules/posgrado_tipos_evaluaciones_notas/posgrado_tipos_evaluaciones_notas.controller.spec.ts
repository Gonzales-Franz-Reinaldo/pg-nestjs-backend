import { Test, TestingModule } from '@nestjs/testing';
import { PosgradoTiposEvaluacionesNotasController } from './posgrado_tipos_evaluaciones_notas.controller';
import { PosgradoTiposEvaluacionesNotasService } from './posgrado_tipos_evaluaciones_notas.service';

describe('PosgradoTiposEvaluacionesNotasController', () => {
  let controller: PosgradoTiposEvaluacionesNotasController;
  let service: PosgradoTiposEvaluacionesNotasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PosgradoTiposEvaluacionesNotasController],
      providers: [
        {
          provide: PosgradoTiposEvaluacionesNotasService,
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

    controller = module.get<PosgradoTiposEvaluacionesNotasController>(PosgradoTiposEvaluacionesNotasController);
    service = module.get<PosgradoTiposEvaluacionesNotasService>(PosgradoTiposEvaluacionesNotasService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrado_tipos_evaluaciones_notas', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrado_tipos_evaluaciones_notas', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrado_tipos_evaluaciones_notas', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});