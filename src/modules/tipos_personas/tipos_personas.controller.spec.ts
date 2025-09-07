import { Test, TestingModule } from '@nestjs/testing';
import { TiposPersonasController } from './tipos_personas.controller';
import { TiposPersonasService } from './tipos_personas.service';

describe('TiposPersonasController', () => {
  let controller: TiposPersonasController;
  let service: TiposPersonasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TiposPersonasController],
      providers: [
        {
          provide: TiposPersonasService,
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

    controller = module.get<TiposPersonasController>(TiposPersonasController);
    service = module.get<TiposPersonasService>(TiposPersonasService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of tipos_personas', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single tipos_personas', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new tipos_personas', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});