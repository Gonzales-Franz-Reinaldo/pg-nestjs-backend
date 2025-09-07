import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NivelesAcademicosService } from './niveles_academicos.service';
import { NivelesAcademicos } from './entities/niveles_academicos.entity';

describe('NivelesAcademicosService', () => {
  let service: NivelesAcademicosService;
  let repository: Repository<NivelesAcademicos>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NivelesAcademicosService,
        {
          provide: getRepositoryToken(NivelesAcademicos),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<NivelesAcademicosService>(NivelesAcademicosService);
    repository = module.get<Repository<NivelesAcademicos>>(getRepositoryToken(NivelesAcademicos));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of niveles_academicos', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single niveles_academicos', async () => {
      const result = new NivelesAcademicos();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new niveles_academicos', async () => {
      const createDto = {};
      const result = new NivelesAcademicos();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});