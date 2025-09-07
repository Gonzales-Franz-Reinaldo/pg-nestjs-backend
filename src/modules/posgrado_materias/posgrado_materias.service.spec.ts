import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PosgradoMateriasService } from './posgrado_materias.service';
import { PosgradoMaterias } from './entities/posgrado_materias.entity';

describe('PosgradoMateriasService', () => {
  let service: PosgradoMateriasService;
  let repository: Repository<PosgradoMaterias>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PosgradoMateriasService,
        {
          provide: getRepositoryToken(PosgradoMaterias),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PosgradoMateriasService>(PosgradoMateriasService);
    repository = module.get<Repository<PosgradoMaterias>>(getRepositoryToken(PosgradoMaterias));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrado_materias', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrado_materias', async () => {
      const result = new PosgradoMaterias();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrado_materias', async () => {
      const createDto = {};
      const result = new PosgradoMaterias();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});