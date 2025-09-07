import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PisosService } from './pisos.service';
import { Pisos } from './entities/pisos.entity';

describe('PisosService', () => {
  let service: PisosService;
  let repository: Repository<Pisos>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PisosService,
        {
          provide: getRepositoryToken(Pisos),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PisosService>(PisosService);
    repository = module.get<Repository<Pisos>>(getRepositoryToken(Pisos));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of pisos', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single pisos', async () => {
      const result = new Pisos();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new pisos', async () => {
      const createDto = {};
      const result = new Pisos();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});