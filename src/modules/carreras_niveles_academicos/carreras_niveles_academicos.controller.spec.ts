import { Test, TestingModule } from '@nestjs/testing';
import { CarrerasNivelesAcademicosController } from './carreras_niveles_academicos.controller';
import { CarrerasNivelesAcademicosService } from './carreras_niveles_academicos.service';

describe('CarrerasNivelesAcademicosController', () => {
  let controller: CarrerasNivelesAcademicosController;
  let service: CarrerasNivelesAcademicosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CarrerasNivelesAcademicosController],
      providers: [
        {
          provide: CarrerasNivelesAcademicosService,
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

    controller = module.get<CarrerasNivelesAcademicosController>(CarrerasNivelesAcademicosController);
    service = module.get<CarrerasNivelesAcademicosService>(CarrerasNivelesAcademicosService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of carreras_niveles_academicos', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single carreras_niveles_academicos', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new carreras_niveles_academicos', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});