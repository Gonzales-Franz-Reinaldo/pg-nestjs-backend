import { Test, TestingModule } from '@nestjs/testing';
import { ExtractosBancariosController } from './extractos_bancarios.controller';
import { ExtractosBancariosService } from './extractos_bancarios.service';

describe('ExtractosBancariosController', () => {
  let controller: ExtractosBancariosController;
  let service: ExtractosBancariosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ExtractosBancariosController],
      providers: [
        {
          provide: ExtractosBancariosService,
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

    controller = module.get<ExtractosBancariosController>(ExtractosBancariosController);
    service = module.get<ExtractosBancariosService>(ExtractosBancariosService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of extractos_bancarios', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single extractos_bancarios', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new extractos_bancarios', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});