import { Test, TestingModule } from '@nestjs/testing';
import { EmisionCedulasController } from './emision_cedulas.controller';
import { EmisionCedulasService } from './emision_cedulas.service';

describe('EmisionCedulasController', () => {
  let controller: EmisionCedulasController;
  let service: EmisionCedulasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EmisionCedulasController],
      providers: [
        {
          provide: EmisionCedulasService,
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

    controller = module.get<EmisionCedulasController>(EmisionCedulasController);
    service = module.get<EmisionCedulasService>(EmisionCedulasService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of emision_cedulas', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single emision_cedulas', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new emision_cedulas', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});