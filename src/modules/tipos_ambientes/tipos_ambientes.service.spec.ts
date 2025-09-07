import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TiposAmbientesService } from './tipos_ambientes.service';
import { TiposAmbientes } from './entities/tipos_ambientes.entity';

describe('TiposAmbientesService', () => {
  let service: TiposAmbientesService;
  let repository: Repository<TiposAmbientes>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TiposAmbientesService,
        {
          provide: getRepositoryToken(TiposAmbientes),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<TiposAmbientesService>(TiposAmbientesService);
    repository = module.get<Repository<TiposAmbientes>>(getRepositoryToken(TiposAmbientes));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of tipos_ambientes', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single tipos_ambientes', async () => {
      const result = new TiposAmbientes();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new tipos_ambientes', async () => {
      const createDto = {};
      const result = new TiposAmbientes();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});