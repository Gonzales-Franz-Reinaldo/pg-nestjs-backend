import { Test, TestingModule } from '@nestjs/testing';
import { PosgradoMateriasController } from './posgrado_materias.controller';
import { PosgradoMateriasService } from './posgrado_materias.service';

describe('PosgradoMateriasController', () => {
  let controller: PosgradoMateriasController;
  let service: PosgradoMateriasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PosgradoMateriasController],
      providers: [
        {
          provide: PosgradoMateriasService,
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

    controller = module.get<PosgradoMateriasController>(PosgradoMateriasController);
    service = module.get<PosgradoMateriasService>(PosgradoMateriasService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrado_materias', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrado_materias', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrado_materias', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});