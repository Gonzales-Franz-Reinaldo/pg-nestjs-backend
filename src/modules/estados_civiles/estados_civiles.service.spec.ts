import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EstadosCivilesService } from './estados_civiles.service';
import { EstadosCiviles } from './entities/estados_civiles.entity';

describe('EstadosCivilesService', () => {
  let service: EstadosCivilesService;
  let repository: Repository<EstadosCiviles>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EstadosCivilesService,
        {
          provide: getRepositoryToken(EstadosCiviles),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<EstadosCivilesService>(EstadosCivilesService);
    repository = module.get<Repository<EstadosCiviles>>(getRepositoryToken(EstadosCiviles));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of estados_civiles', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single estados_civiles', async () => {
      const result = new EstadosCiviles();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new estados_civiles', async () => {
      const createDto = {};
      const result = new EstadosCiviles();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});