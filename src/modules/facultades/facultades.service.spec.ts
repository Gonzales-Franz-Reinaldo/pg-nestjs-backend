import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FacultadesService } from './facultades.service';
import { Facultades } from './entities/facultades.entity';

describe('FacultadesService', () => {
  let service: FacultadesService;
  let repository: Repository<Facultades>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FacultadesService,
        {
          provide: getRepositoryToken(Facultades),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<FacultadesService>(FacultadesService);
    repository = module.get<Repository<Facultades>>(getRepositoryToken(Facultades));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of facultades', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single facultades', async () => {
      const result = new Facultades();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new facultades', async () => {
      const createDto = {};
      const result = new Facultades();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});