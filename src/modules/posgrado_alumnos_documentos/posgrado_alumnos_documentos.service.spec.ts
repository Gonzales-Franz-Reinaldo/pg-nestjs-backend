import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PosgradoAlumnosDocumentosService } from './posgrado_alumnos_documentos.service';
import { PosgradoAlumnosDocumentos } from './entities/posgrado_alumnos_documentos.entity';

describe('PosgradoAlumnosDocumentosService', () => {
  let service: PosgradoAlumnosDocumentosService;
  let repository: Repository<PosgradoAlumnosDocumentos>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PosgradoAlumnosDocumentosService,
        {
          provide: getRepositoryToken(PosgradoAlumnosDocumentos),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PosgradoAlumnosDocumentosService>(PosgradoAlumnosDocumentosService);
    repository = module.get<Repository<PosgradoAlumnosDocumentos>>(getRepositoryToken(PosgradoAlumnosDocumentos));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrado_alumnos_documentos', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrado_alumnos_documentos', async () => {
      const result = new PosgradoAlumnosDocumentos();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrado_alumnos_documentos', async () => {
      const createDto = {};
      const result = new PosgradoAlumnosDocumentos();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});