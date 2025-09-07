import { Test, TestingModule } from '@nestjs/testing';
import { PosgradoAsignacionesDocentesController } from './posgrado_asignaciones_docentes.controller';
import { PosgradoAsignacionesDocentesService } from './posgrado_asignaciones_docentes.service';

describe('PosgradoAsignacionesDocentesController', () => {
  let controller: PosgradoAsignacionesDocentesController;
  let service: PosgradoAsignacionesDocentesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PosgradoAsignacionesDocentesController],
      providers: [
        {
          provide: PosgradoAsignacionesDocentesService,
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

    controller = module.get<PosgradoAsignacionesDocentesController>(PosgradoAsignacionesDocentesController);
    service = module.get<PosgradoAsignacionesDocentesService>(PosgradoAsignacionesDocentesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrado_asignaciones_docentes', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrado_asignaciones_docentes', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrado_asignaciones_docentes', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});