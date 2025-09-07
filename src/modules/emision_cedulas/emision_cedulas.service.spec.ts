import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmisionCedulasService } from './emision_cedulas.service';
import { EmisionCedulas } from './entities/emision_cedulas.entity';

describe('EmisionCedulasService', () => {
  let service: EmisionCedulasService;
  let repository: Repository<EmisionCedulas>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EmisionCedulasService,
        {
          provide: getRepositoryToken(EmisionCedulas),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<EmisionCedulasService>(EmisionCedulasService);
    repository = module.get<Repository<EmisionCedulas>>(getRepositoryToken(EmisionCedulas));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of emision_cedulas', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single emision_cedulas', async () => {
      const result = new EmisionCedulas();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new emision_cedulas', async () => {
      const createDto = {};
      const result = new EmisionCedulas();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});