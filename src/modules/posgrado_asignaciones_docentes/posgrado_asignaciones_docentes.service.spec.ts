import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PosgradoAsignacionesDocentesService } from './posgrado_asignaciones_docentes.service';
import { PosgradoAsignacionesDocentes } from './entities/posgrado_asignaciones_docentes.entity';

describe('PosgradoAsignacionesDocentesService', () => {
  let service: PosgradoAsignacionesDocentesService;
  let repository: Repository<PosgradoAsignacionesDocentes>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PosgradoAsignacionesDocentesService,
        {
          provide: getRepositoryToken(PosgradoAsignacionesDocentes),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PosgradoAsignacionesDocentesService>(PosgradoAsignacionesDocentesService);
    repository = module.get<Repository<PosgradoAsignacionesDocentes>>(getRepositoryToken(PosgradoAsignacionesDocentes));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrado_asignaciones_docentes', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrado_asignaciones_docentes', async () => {
      const result = new PosgradoAsignacionesDocentes();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrado_asignaciones_docentes', async () => {
      const createDto = {};
      const result = new PosgradoAsignacionesDocentes();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});