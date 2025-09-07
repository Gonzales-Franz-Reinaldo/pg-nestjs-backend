import { Test, TestingModule } from '@nestjs/testing';
import { PersonasDirectoresPosgradosController } from './personas_directores_posgrados.controller';
import { PersonasDirectoresPosgradosService } from './personas_directores_posgrados.service';

describe('PersonasDirectoresPosgradosController', () => {
  let controller: PersonasDirectoresPosgradosController;
  let service: PersonasDirectoresPosgradosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PersonasDirectoresPosgradosController],
      providers: [
        {
          provide: PersonasDirectoresPosgradosService,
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

    controller = module.get<PersonasDirectoresPosgradosController>(PersonasDirectoresPosgradosController);
    service = module.get<PersonasDirectoresPosgradosService>(PersonasDirectoresPosgradosService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of personas_directores_posgrados', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single personas_directores_posgrados', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new personas_directores_posgrados', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});