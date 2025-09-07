import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TramitesDocumentosService } from './tramites_documentos.service';
import { TramitesDocumentos } from './entities/tramites_documentos.entity';

describe('TramitesDocumentosService', () => {
  let service: TramitesDocumentosService;
  let repository: Repository<TramitesDocumentos>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TramitesDocumentosService,
        {
          provide: getRepositoryToken(TramitesDocumentos),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<TramitesDocumentosService>(TramitesDocumentosService);
    repository = module.get<Repository<TramitesDocumentos>>(getRepositoryToken(TramitesDocumentos));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of tramites_documentos', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single tramites_documentos', async () => {
      const result = new TramitesDocumentos();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new tramites_documentos', async () => {
      const createDto = {};
      const result = new TramitesDocumentos();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});