import { Test, TestingModule } from '@nestjs/testing';
import { EstadosCivilesController } from './estados_civiles.controller';
import { EstadosCivilesService } from './estados_civiles.service';

describe('EstadosCivilesController', () => {
  let controller: EstadosCivilesController;
  let service: EstadosCivilesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EstadosCivilesController],
      providers: [
        {
          provide: EstadosCivilesService,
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

    controller = module.get<EstadosCivilesController>(EstadosCivilesController);
    service = module.get<EstadosCivilesService>(EstadosCivilesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of estados_civiles', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single estados_civiles', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new estados_civiles', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});