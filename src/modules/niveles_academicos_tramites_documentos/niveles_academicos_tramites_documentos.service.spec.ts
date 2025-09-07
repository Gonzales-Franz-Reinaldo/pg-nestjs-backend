import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NivelesAcademicosTramitesDocumentosService } from './niveles_academicos_tramites_documentos.service';
import { NivelesAcademicosTramitesDocumentos } from './entities/niveles_academicos_tramites_documentos.entity';

describe('NivelesAcademicosTramitesDocumentosService', () => {
  let service: NivelesAcademicosTramitesDocumentosService;
  let repository: Repository<NivelesAcademicosTramitesDocumentos>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NivelesAcademicosTramitesDocumentosService,
        {
          provide: getRepositoryToken(NivelesAcademicosTramitesDocumentos),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<NivelesAcademicosTramitesDocumentosService>(NivelesAcademicosTramitesDocumentosService);
    repository = module.get<Repository<NivelesAcademicosTramitesDocumentos>>(getRepositoryToken(NivelesAcademicosTramitesDocumentos));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of niveles_academicos_tramites_documentos', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single niveles_academicos_tramites_documentos', async () => {
      const result = new NivelesAcademicosTramitesDocumentos();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new niveles_academicos_tramites_documentos', async () => {
      const createDto = {};
      const result = new NivelesAcademicosTramitesDocumentos();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});