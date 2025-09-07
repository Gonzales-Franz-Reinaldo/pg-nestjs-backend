import { Test, TestingModule } from '@nestjs/testing';
import { PosgradoCalificacionesController } from './posgrado_calificaciones.controller';
import { PosgradoCalificacionesService } from './posgrado_calificaciones.service';

describe('PosgradoCalificacionesController', () => {
  let controller: PosgradoCalificacionesController;
  let service: PosgradoCalificacionesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PosgradoCalificacionesController],
      providers: [
        {
          provide: PosgradoCalificacionesService,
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

    controller = module.get<PosgradoCalificacionesController>(PosgradoCalificacionesController);
    service = module.get<PosgradoCalificacionesService>(PosgradoCalificacionesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrado_calificaciones', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrado_calificaciones', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrado_calificaciones', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});