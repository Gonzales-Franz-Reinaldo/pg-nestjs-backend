import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PosgradosProgramasService } from './posgrados_programas.service';
import { PosgradosProgramas } from './entities/posgrados_programas.entity';

describe('PosgradosProgramasService', () => {
  let service: PosgradosProgramasService;
  let repository: Repository<PosgradosProgramas>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PosgradosProgramasService,
        {
          provide: getRepositoryToken(PosgradosProgramas),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PosgradosProgramasService>(PosgradosProgramasService);
    repository = module.get<Repository<PosgradosProgramas>>(getRepositoryToken(PosgradosProgramas));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of posgrados_programas', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single posgrados_programas', async () => {
      const result = new PosgradosProgramas();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new posgrados_programas', async () => {
      const createDto = {};
      const result = new PosgradosProgramas();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});