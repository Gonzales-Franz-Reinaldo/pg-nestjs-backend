import { Test, TestingModule } from '@nestjs/testing';
import { SexosController } from './sexos.controller';
import { SexosService } from './sexos.service';

describe('SexosController', () => {
  let controller: SexosController;
  let service: SexosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SexosController],
      providers: [
        {
          provide: SexosService,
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

    controller = module.get<SexosController>(SexosController);
    service = module.get<SexosService>(SexosService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of sexos', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single sexos', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new sexos', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});