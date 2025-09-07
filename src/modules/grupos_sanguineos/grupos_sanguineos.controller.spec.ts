import { Test, TestingModule } from '@nestjs/testing';
import { GruposSanguineosController } from './grupos_sanguineos.controller';
import { GruposSanguineosService } from './grupos_sanguineos.service';

describe('GruposSanguineosController', () => {
  let controller: GruposSanguineosController;
  let service: GruposSanguineosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GruposSanguineosController],
      providers: [
        {
          provide: GruposSanguineosService,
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

    controller = module.get<GruposSanguineosController>(GruposSanguineosController);
    service = module.get<GruposSanguineosService>(GruposSanguineosService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of grupos_sanguineos', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single grupos_sanguineos', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new grupos_sanguineos', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});