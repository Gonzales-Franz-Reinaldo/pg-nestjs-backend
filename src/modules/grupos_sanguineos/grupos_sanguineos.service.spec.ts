import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GruposSanguineosService } from './grupos_sanguineos.service';
import { GruposSanguineos } from './entities/grupos_sanguineos.entity';

describe('GruposSanguineosService', () => {
  let service: GruposSanguineosService;
  let repository: Repository<GruposSanguineos>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GruposSanguineosService,
        {
          provide: getRepositoryToken(GruposSanguineos),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<GruposSanguineosService>(GruposSanguineosService);
    repository = module.get<Repository<GruposSanguineos>>(getRepositoryToken(GruposSanguineos));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of grupos_sanguineos', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single grupos_sanguineos', async () => {
      const result = new GruposSanguineos();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new grupos_sanguineos', async () => {
      const createDto = {};
      const result = new GruposSanguineos();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});