import { Test, TestingModule } from '@nestjs/testing';
import { PisosBloquesController } from './pisos_bloques.controller';
import { PisosBloquesService } from './pisos_bloques.service';

describe('PisosBloquesController', () => {
  let controller: PisosBloquesController;
  let service: PisosBloquesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PisosBloquesController],
      providers: [
        {
          provide: PisosBloquesService,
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

    controller = module.get<PisosBloquesController>(PisosBloquesController);
    service = module.get<PisosBloquesService>(PisosBloquesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of pisos_bloques', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single pisos_bloques', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new pisos_bloques', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});