import { Test, TestingModule } from '@nestjs/testing';
import { PersonasAlumnosPosgradosController } from './personas_alumnos_posgrados.controller';
import { PersonasAlumnosPosgradosService } from './personas_alumnos_posgrados.service';

describe('PersonasAlumnosPosgradosController', () => {
  let controller: PersonasAlumnosPosgradosController;
  let service: PersonasAlumnosPosgradosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PersonasAlumnosPosgradosController],
      providers: [
        {
          provide: PersonasAlumnosPosgradosService,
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

    controller = module.get<PersonasAlumnosPosgradosController>(PersonasAlumnosPosgradosController);
    service = module.get<PersonasAlumnosPosgradosService>(PersonasAlumnosPosgradosService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of personas_alumnos_posgrados', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single personas_alumnos_posgrados', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new personas_alumnos_posgrados', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});