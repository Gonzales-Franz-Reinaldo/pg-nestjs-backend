import { Test, TestingModule } from '@nestjs/testing';
import { PosgradosProgramasController } from './posgrados_programas.controller';
import { PosgradosProgramasService } from './posgrados_programas.service';

describe('PosgradosProgramasController', () => {
  let controller: PosgradosProgramasController;
  let service: PosgradosProgramasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PosgradosProgramasController],
      providers: [
        {
          provide: PosgradosProgramasService,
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

    controller = module.get<PosgradosProgramasController>(PosgradosProgramasController);
    service = module.get<PosgradosProgramasService>(PosgradosProgramasService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrados_programas', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrados_programas', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrados_programas', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});