import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HorasClasesService } from './horas_clases.service';
import { HorasClases } from './entities/horas_clases.entity';

describe('HorasClasesService', () => {
  let service: HorasClasesService;
  let repository: Repository<HorasClases>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        HorasClasesService,
        {
          provide: getRepositoryToken(HorasClases),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<HorasClasesService>(HorasClasesService);
    repository = module.get<Repository<HorasClases>>(getRepositoryToken(HorasClases));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of horas_clases', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single horas_clases', async () => {
      const result = new HorasClases();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new horas_clases', async () => {
      const createDto = {};
      const result = new HorasClases();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});