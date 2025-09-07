import { Test, TestingModule } from '@nestjs/testing';
import { PosgradoAlumnosDocumentosController } from './posgrado_alumnos_documentos.controller';
import { PosgradoAlumnosDocumentosService } from './posgrado_alumnos_documentos.service';

describe('PosgradoAlumnosDocumentosController', () => {
  let controller: PosgradoAlumnosDocumentosController;
  let service: PosgradoAlumnosDocumentosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PosgradoAlumnosDocumentosController],
      providers: [
        {
          provide: PosgradoAlumnosDocumentosService,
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

    controller = module.get<PosgradoAlumnosDocumentosController>(PosgradoAlumnosDocumentosController);
    service = module.get<PosgradoAlumnosDocumentosService>(PosgradoAlumnosDocumentosService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrado_alumnos_documentos', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrado_alumnos_documentos', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrado_alumnos_documentos', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});