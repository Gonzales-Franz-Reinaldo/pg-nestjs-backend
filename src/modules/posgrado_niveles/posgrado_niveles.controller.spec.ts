import { Test, TestingModule } from '@nestjs/testing';
import { PosgradoNivelesController } from './posgrado_niveles.controller';
import { PosgradoNivelesService } from './posgrado_niveles.service';

describe('PosgradoNivelesController', () => {
  let controller: PosgradoNivelesController;
  let service: PosgradoNivelesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PosgradoNivelesController],
      providers: [
        {
          provide: PosgradoNivelesService,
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

    controller = module.get<PosgradoNivelesController>(PosgradoNivelesController);
    service = module.get<PosgradoNivelesService>(PosgradoNivelesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrado_niveles', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrado_niveles', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrado_niveles', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});