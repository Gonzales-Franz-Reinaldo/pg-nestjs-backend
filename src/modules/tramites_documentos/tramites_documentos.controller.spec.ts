import { Test, TestingModule } from '@nestjs/testing';
import { TramitesDocumentosController } from './tramites_documentos.controller';
import { TramitesDocumentosService } from './tramites_documentos.service';

describe('TramitesDocumentosController', () => {
  let controller: TramitesDocumentosController;
  let service: TramitesDocumentosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TramitesDocumentosController],
      providers: [
        {
          provide: TramitesDocumentosService,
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

    controller = module.get<TramitesDocumentosController>(TramitesDocumentosController);
    service = module.get<TramitesDocumentosService>(TramitesDocumentosService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of tramites_documentos', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single tramites_documentos', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new tramites_documentos', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});