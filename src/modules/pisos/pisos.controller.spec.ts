import { Test, TestingModule } from '@nestjs/testing';
import { PisosController } from './pisos.controller';
import { PisosService } from './pisos.service';

describe('PisosController', () => {
  let controller: PisosController;
  let service: PisosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PisosController],
      providers: [
        {
          provide: PisosService,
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

    controller = module.get<PisosController>(PisosController);
    service = module.get<PisosService>(PisosService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of pisos', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single pisos', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new pisos', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});