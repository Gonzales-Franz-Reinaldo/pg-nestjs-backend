import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FacultadesEdificiosService } from './facultades_edificios.service';
import { FacultadesEdificios } from './entities/facultades_edificios.entity';

describe('FacultadesEdificiosService', () => {
  let service: FacultadesEdificiosService;
  let repository: Repository<FacultadesEdificios>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FacultadesEdificiosService,
        {
          provide: getRepositoryToken(FacultadesEdificios),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<FacultadesEdificiosService>(FacultadesEdificiosService);
    repository = module.get<Repository<FacultadesEdificios>>(getRepositoryToken(FacultadesEdificios));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of facultades_edificios', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single facultades_edificios', async () => {
      const result = new FacultadesEdificios();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new facultades_edificios', async () => {
      const createDto = {};
      const result = new FacultadesEdificios();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});