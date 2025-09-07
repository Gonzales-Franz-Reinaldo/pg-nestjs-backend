import { Test, TestingModule } from '@nestjs/testing';
import { PosgradoClasesVideosController } from './posgrado_clases_videos.controller';
import { PosgradoClasesVideosService } from './posgrado_clases_videos.service';

describe('PosgradoClasesVideosController', () => {
  let controller: PosgradoClasesVideosController;
  let service: PosgradoClasesVideosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PosgradoClasesVideosController],
      providers: [
        {
          provide: PosgradoClasesVideosService,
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

    controller = module.get<PosgradoClasesVideosController>(PosgradoClasesVideosController);
    service = module.get<PosgradoClasesVideosService>(PosgradoClasesVideosService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrado_clases_videos', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrado_clases_videos', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrado_clases_videos', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});