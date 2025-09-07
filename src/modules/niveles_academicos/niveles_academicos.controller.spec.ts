import { Test, TestingModule } from '@nestjs/testing';
import { NivelesAcademicosController } from './niveles_academicos.controller';
import { NivelesAcademicosService } from './niveles_academicos.service';

describe('NivelesAcademicosController', () => {
  let controller: NivelesAcademicosController;
  let service: NivelesAcademicosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NivelesAcademicosController],
      providers: [
        {
          provide: NivelesAcademicosService,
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

    controller = module.get<NivelesAcademicosController>(NivelesAcademicosController);
    service = module.get<NivelesAcademicosService>(NivelesAcademicosService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of niveles_academicos', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single niveles_academicos', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new niveles_academicos', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});