import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MontosExcedentesService } from './montos_excedentes.service';
import { MontosExcedentes } from './entities/montos_excedentes.entity';

describe('MontosExcedentesService', () => {
  let service: MontosExcedentesService;
  let repository: Repository<MontosExcedentes>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MontosExcedentesService,
        {
          provide: getRepositoryToken(MontosExcedentes),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<MontosExcedentesService>(MontosExcedentesService);
    repository = module.get<Repository<MontosExcedentes>>(getRepositoryToken(MontosExcedentes));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of montos_excedentes', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single montos_excedentes', async () => {
      const result = new MontosExcedentes();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new montos_excedentes', async () => {
      const createDto = {};
      const result = new MontosExcedentes();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});