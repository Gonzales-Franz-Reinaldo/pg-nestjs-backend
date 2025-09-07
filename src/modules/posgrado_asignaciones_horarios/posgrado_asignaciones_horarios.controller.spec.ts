import { Test, TestingModule } from '@nestjs/testing';
import { PosgradoAsignacionesHorariosController } from './posgrado_asignaciones_horarios.controller';
import { PosgradoAsignacionesHorariosService } from './posgrado_asignaciones_horarios.service';

describe('PosgradoAsignacionesHorariosController', () => {
  let controller: PosgradoAsignacionesHorariosController;
  let service: PosgradoAsignacionesHorariosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PosgradoAsignacionesHorariosController],
      providers: [
        {
          provide: PosgradoAsignacionesHorariosService,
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

    controller = module.get<PosgradoAsignacionesHorariosController>(PosgradoAsignacionesHorariosController);
    service = module.get<PosgradoAsignacionesHorariosService>(PosgradoAsignacionesHorariosService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrado_asignaciones_horarios', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrado_asignaciones_horarios', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrado_asignaciones_horarios', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});