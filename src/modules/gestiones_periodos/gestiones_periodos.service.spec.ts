import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GestionesPeriodosService } from './gestiones_periodos.service';
import { GestionesPeriodos } from './entities/gestiones_periodos.entity';

describe('GestionesPeriodosService', () => {
  let service: GestionesPeriodosService;
  let repository: Repository<GestionesPeriodos>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GestionesPeriodosService,
        {
          provide: getRepositoryToken(GestionesPeriodos),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<GestionesPeriodosService>(GestionesPeriodosService);
    repository = module.get<Repository<GestionesPeriodos>>(getRepositoryToken(GestionesPeriodos));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of gestiones_periodos', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single gestiones_periodos', async () => {
      const result = new GestionesPeriodos();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new gestiones_periodos', async () => {
      const createDto = {};
      const result = new GestionesPeriodos();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});