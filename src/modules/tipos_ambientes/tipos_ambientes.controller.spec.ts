import { Test, TestingModule } from '@nestjs/testing';
import { TiposAmbientesController } from './tipos_ambientes.controller';
import { TiposAmbientesService } from './tipos_ambientes.service';

describe('TiposAmbientesController', () => {
  let controller: TiposAmbientesController;
  let service: TiposAmbientesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TiposAmbientesController],
      providers: [
        {
          provide: TiposAmbientesService,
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

    controller = module.get<TiposAmbientesController>(TiposAmbientesController);
    service = module.get<TiposAmbientesService>(TiposAmbientesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of tipos_ambientes', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single tipos_ambientes', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new tipos_ambientes', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});