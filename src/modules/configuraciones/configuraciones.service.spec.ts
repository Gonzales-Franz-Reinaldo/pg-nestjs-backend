import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfiguracionesService } from './configuraciones.service';
import { Configuraciones } from './entities/configuraciones.entity';

describe('ConfiguracionesService', () => {
  let service: ConfiguracionesService;
  let repository: Repository<Configuraciones>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ConfiguracionesService,
        {
          provide: getRepositoryToken(Configuraciones),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<ConfiguracionesService>(ConfiguracionesService);
    repository = module.get<Repository<Configuraciones>>(getRepositoryToken(Configuraciones));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of configuraciones', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single configuraciones', async () => {
      const result = new Configuraciones();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new configuraciones', async () => {
      const createDto = {};
      const result = new Configuraciones();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});