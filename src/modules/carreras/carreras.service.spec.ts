import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CarrerasService } from './carreras.service';
import { Carreras } from './entities/carreras.entity';

describe('CarrerasService', () => {
  let service: CarrerasService;
  let repository: Repository<Carreras>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CarrerasService,
        {
          provide: getRepositoryToken(Carreras),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<CarrerasService>(CarrerasService);
    repository = module.get<Repository<Carreras>>(getRepositoryToken(Carreras));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of carreras', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single carreras', async () => {
      const result = new Carreras();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new carreras', async () => {
      const createDto = {};
      const result = new Carreras();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});