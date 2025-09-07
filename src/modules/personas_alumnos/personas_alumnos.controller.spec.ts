import { Test, TestingModule } from '@nestjs/testing';
import { PersonasAlumnosController } from './personas_alumnos.controller';
import { PersonasAlumnosService } from './personas_alumnos.service';

describe('PersonasAlumnosController', () => {
  let controller: PersonasAlumnosController;
  let service: PersonasAlumnosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PersonasAlumnosController],
      providers: [
        {
          provide: PersonasAlumnosService,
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

    controller = module.get<PersonasAlumnosController>(PersonasAlumnosController);
    service = module.get<PersonasAlumnosService>(PersonasAlumnosService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of personas_alumnos', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single personas_alumnos', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new personas_alumnos', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});