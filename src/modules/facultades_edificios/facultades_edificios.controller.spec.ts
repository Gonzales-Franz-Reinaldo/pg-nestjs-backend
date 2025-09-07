import { Test, TestingModule } from '@nestjs/testing';
import { FacultadesEdificiosController } from './facultades_edificios.controller';
import { FacultadesEdificiosService } from './facultades_edificios.service';

describe('FacultadesEdificiosController', () => {
  let controller: FacultadesEdificiosController;
  let service: FacultadesEdificiosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FacultadesEdificiosController],
      providers: [
        {
          provide: FacultadesEdificiosService,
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

    controller = module.get<FacultadesEdificiosController>(FacultadesEdificiosController);
    service = module.get<FacultadesEdificiosService>(FacultadesEdificiosService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of facultades_edificios', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single facultades_edificios', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new facultades_edificios', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});