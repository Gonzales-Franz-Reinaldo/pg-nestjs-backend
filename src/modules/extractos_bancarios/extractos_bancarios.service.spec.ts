import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ExtractosBancariosService } from './extractos_bancarios.service';
import { ExtractosBancarios } from './entities/extractos_bancarios.entity';

describe('ExtractosBancariosService', () => {
  let service: ExtractosBancariosService;
  let repository: Repository<ExtractosBancarios>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ExtractosBancariosService,
        {
          provide: getRepositoryToken(ExtractosBancarios),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<ExtractosBancariosService>(ExtractosBancariosService);
    repository = module.get<Repository<ExtractosBancarios>>(getRepositoryToken(ExtractosBancarios));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of extractos_bancarios', async () => {
      const result = [];
      jest.spyOn(repository, 'find').mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single extractos_bancarios', async () => {
      const result = new ExtractosBancarios();
      jest.spyOn(repository, 'findOne').mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });
  });

  describe('create', () => {
    it('should create a new extractos_bancarios', async () => {
      const createDto = {};
      const result = new ExtractosBancarios();
      
      jest.spyOn(repository, 'create').mockReturnValue(result);
      jest.spyOn(repository, 'save').mockResolvedValue(result);

      expect(await service.create(createDto)).toBe(result);
    });
  });
});