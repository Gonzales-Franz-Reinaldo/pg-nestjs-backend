import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PosgradoTiposEvaluacionesNotasService } from './posgrado_tipos_evaluaciones_notas.service';
import { PosgradoTiposEvaluacionesNotas } from './entities/posgrado_tipos_evaluaciones_notas.entity';

describe('PosgradoTiposEvaluacionesNotasService', () => {
  let service: PosgradoTiposEvaluacionesNotasService;
  let repository: Repository<PosgradoTiposEvaluacionesNotas>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PosgradoTiposEvaluacionesNotasService,
        {
          provide: getRepositoryToken(PosgradoTiposEvaluacionesNotas),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PosgradoTiposEvaluacionesNotasService>(PosgradoTiposEvaluacionesNotasService);
    repository = module.get<Repository<PosgradoTiposEvaluacionesNotas>>(getRepositoryToken(PosgradoTiposEvaluacionesNotas));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrado_tipos_evaluaciones_notas', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrado_tipos_evaluaciones_notas', async () => {
      const result = new PosgradoTiposEvaluacionesNotas();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrado_tipos_evaluaciones_notas', async () => {
      const createDto = {};
      const result = new PosgradoTiposEvaluacionesNotas();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});