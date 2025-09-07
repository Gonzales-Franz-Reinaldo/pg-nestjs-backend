import { Test, TestingModule } from '@nestjs/testing';
import { PersonasFacultadesAdministradoresController } from './personas_facultades_administradores.controller';
import { PersonasFacultadesAdministradoresService } from './personas_facultades_administradores.service';

describe('PersonasFacultadesAdministradoresController', () => {
  let controller: PersonasFacultadesAdministradoresController;
  let service: PersonasFacultadesAdministradoresService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PersonasFacultadesAdministradoresController],
      providers: [
        {
          provide: PersonasFacultadesAdministradoresService,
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

    controller = module.get<PersonasFacultadesAdministradoresController>(PersonasFacultadesAdministradoresController);
    service = module.get<PersonasFacultadesAdministradoresService>(PersonasFacultadesAdministradoresService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of personas_facultades_administradores', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single personas_facultades_administradores', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new personas_facultades_administradores', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});