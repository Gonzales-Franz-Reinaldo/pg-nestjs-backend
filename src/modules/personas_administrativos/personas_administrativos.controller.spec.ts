import { Test, TestingModule } from '@nestjs/testing';
import { PersonasAdministrativosController } from './personas_administrativos.controller';
import { PersonasAdministrativosService } from './personas_administrativos.service';

describe('PersonasAdministrativosController', () => {
  let controller: PersonasAdministrativosController;
  let service: PersonasAdministrativosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PersonasAdministrativosController],
      providers: [
        {
          provide: PersonasAdministrativosService,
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

    controller = module.get<PersonasAdministrativosController>(PersonasAdministrativosController);
    service = module.get<PersonasAdministrativosService>(PersonasAdministrativosService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of personas_administrativos', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single personas_administrativos', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new personas_administrativos', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});