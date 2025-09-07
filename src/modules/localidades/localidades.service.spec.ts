import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LocalidadesService } from './localidades.service';
import { Localidades } from './entities/localidades.entity';

describe('LocalidadesService', () => {
  let service: LocalidadesService;
  let repository: Repository<Localidades>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LocalidadesService,
        {
          provide: getRepositoryToken(Localidades),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<LocalidadesService>(LocalidadesService);
    repository = module.get<Repository<Localidades>>(getRepositoryToken(Localidades));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of localidades', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single localidades', async () => {
      const result = new Localidades();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new localidades', async () => {
      const createDto = {};
      const result = new Localidades();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});