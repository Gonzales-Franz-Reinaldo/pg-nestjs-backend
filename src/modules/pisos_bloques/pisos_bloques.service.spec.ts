import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PisosBloquesService } from './pisos_bloques.service';
import { PisosBloques } from './entities/pisos_bloques.entity';

describe('PisosBloquesService', () => {
  let service: PisosBloquesService;
  let repository: Repository<PisosBloques>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PisosBloquesService,
        {
          provide: getRepositoryToken(PisosBloques),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<PisosBloquesService>(PisosBloquesService);
    repository = module.get<Repository<PisosBloques>>(getRepositoryToken(PisosBloques));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of pisos_bloques', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single pisos_bloques', async () => {
      const result = new PisosBloques();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new pisos_bloques', async () => {
      const createDto = {};
      const result = new PisosBloques();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});