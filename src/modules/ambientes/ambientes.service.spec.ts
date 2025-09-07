import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AmbientesService } from './ambientes.service';
import { Ambientes } from './entities/ambientes.entity';

describe('AmbientesService', () => {
  let service: AmbientesService;
  let repository: Repository<Ambientes>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AmbientesService,
        {
          provide: getRepositoryToken(Ambientes),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<AmbientesService>(AmbientesService);
    repository = module.get<Repository<Ambientes>>(getRepositoryToken(Ambientes));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of ambientes', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single ambientes', async () => {
      const result = new Ambientes();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new ambientes', async () => {
      const createDto = {};
      const result = new Ambientes();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});