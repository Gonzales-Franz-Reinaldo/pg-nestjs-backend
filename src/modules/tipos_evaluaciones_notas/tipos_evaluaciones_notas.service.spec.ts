import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TiposEvaluacionesNotasService } from './tipos_evaluaciones_notas.service';
import { TiposEvaluacionesNotas } from './entities/tipos_evaluaciones_notas.entity';

describe('TiposEvaluacionesNotasService', () => {
  let service: TiposEvaluacionesNotasService;
  let repository: Repository<TiposEvaluacionesNotas>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TiposEvaluacionesNotasService,
        {
          provide: getRepositoryToken(TiposEvaluacionesNotas),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<TiposEvaluacionesNotasService>(TiposEvaluacionesNotasService);
    repository = module.get<Repository<TiposEvaluacionesNotas>>(getRepositoryToken(TiposEvaluacionesNotas));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of tipos_evaluaciones_notas', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single tipos_evaluaciones_notas', async () => {
      const result = new TiposEvaluacionesNotas();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new tipos_evaluaciones_notas', async () => {
      const createDto = {};
      const result = new TiposEvaluacionesNotas();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});