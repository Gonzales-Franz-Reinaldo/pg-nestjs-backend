import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PosgradoNivelesService } from './posgrado_niveles.service';
import { PosgradoNiveles } from './entities/posgrado_niveles.entity';

describe('PosgradoNivelesService', () => {
  let service: PosgradoNivelesService;
  let repository: Repository<PosgradoNiveles>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PosgradoNivelesService,
        {
          provide: getRepositoryToken(PosgradoNiveles),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PosgradoNivelesService>(PosgradoNivelesService);
    repository = module.get<Repository<PosgradoNiveles>>(getRepositoryToken(PosgradoNiveles));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrado_niveles', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrado_niveles', async () => {
      const result = new PosgradoNiveles();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrado_niveles', async () => {
      const createDto = {};
      const result = new PosgradoNiveles();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});