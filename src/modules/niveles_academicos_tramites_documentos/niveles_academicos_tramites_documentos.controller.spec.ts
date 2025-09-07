import { Test, TestingModule } from '@nestjs/testing';
import { NivelesAcademicosTramitesDocumentosController } from './niveles_academicos_tramites_documentos.controller';
import { NivelesAcademicosTramitesDocumentosService } from './niveles_academicos_tramites_documentos.service';

describe('NivelesAcademicosTramitesDocumentosController', () => {
  let controller: NivelesAcademicosTramitesDocumentosController;
  let service: NivelesAcademicosTramitesDocumentosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NivelesAcademicosTramitesDocumentosController],
      providers: [
        {
          provide: NivelesAcademicosTramitesDocumentosService,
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

    controller = module.get<NivelesAcademicosTramitesDocumentosController>(NivelesAcademicosTramitesDocumentosController);
    service = module.get<NivelesAcademicosTramitesDocumentosService>(NivelesAcademicosTramitesDocumentosService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of niveles_academicos_tramites_documentos', async () => {
      const result = [];
      jest.spyOn(service, 'findAll').mockResolvedValue(result);

      expect(await controller.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single niveles_academicos_tramites_documentos', async () => {
      const result = {};
      jest.spyOn(service, 'findOne').mockResolvedValue(result);

      expect(await controller.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new niveles_academicos_tramites_documentos', async () => {
      const createDto = {};
      const result = {};
      
      jest.spyN(service, 'create').mockResolvedValue(result);

      expect(await controller.create(createDto)).toBe(result);
    });
  });
});