import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PosgradoCalificacionesService } from './posgrado_calificaciones.service';
import { PosgradoCalificaciones } from './entities/posgrado_calificaciones.entity';

describe('PosgradoCalificacionesService', () => {
  let service: PosgradoCalificacionesService;
  let repository: Repository<PosgradoCalificaciones>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PosgradoCalificacionesService,
        {
          provide: getRepositoryToken(PosgradoCalificaciones),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PosgradoCalificacionesService>(PosgradoCalificacionesService);
    repository = module.get<Repository<PosgradoCalificaciones>>(getRepositoryToken(PosgradoCalificaciones));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrado_calificaciones', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrado_calificaciones', async () => {
      const result = new PosgradoCalificaciones();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrado_calificaciones', async () => {
      const createDto = {};
      const result = new PosgradoCalificaciones();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});