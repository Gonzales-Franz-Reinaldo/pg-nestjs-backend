import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CarrerasNivelesAcademicosService } from './carreras_niveles_academicos.service';
import { CarrerasNivelesAcademicos } from './entities/carreras_niveles_academicos.entity';

describe('CarrerasNivelesAcademicosService', () => {
  let service: CarrerasNivelesAcademicosService;
  let repository: Repository<CarrerasNivelesAcademicos>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CarrerasNivelesAcademicosService,
        {
          provide: getRepositoryToken(CarrerasNivelesAcademicos),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<CarrerasNivelesAcademicosService>(CarrerasNivelesAcademicosService);
    repository = module.get<Repository<CarrerasNivelesAcademicos>>(getRepositoryToken(CarrerasNivelesAcademicos));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of carreras_niveles_academicos', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single carreras_niveles_academicos', async () => {
      const result = new CarrerasNivelesAcademicos();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new carreras_niveles_academicos', async () => {
      const createDto = {};
      const result = new CarrerasNivelesAcademicos();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});